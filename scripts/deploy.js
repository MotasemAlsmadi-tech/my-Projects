#!/usr/bin/env node
/**
 * ServiceNow Incidents Portal — Deployment Script
 *
 * Uploads the single-file build (dist-sn/index.html) to a ServiceNow instance
 * as a sys_ui_page record. The portal will then be live at:
 *   https://<instance>.service-now.com/incidents_portal.do
 *
 * Optionally creates a navigation module so it appears in the SN application menu.
 *
 * Usage:
 *   node scripts/deploy.js
 *
 * Required env vars (set in .env.deploy or export before running):
 *   SN_INSTANCE   - full base URL, e.g. https://dev12345.service-now.com
 *   SN_USER       - ServiceNow admin username
 *   SN_PASS       - ServiceNow admin password
 *
 * Optional env vars:
 *   SN_PAGE_NAME  - sys_ui_page name (default: incidents_portal)
 *   SN_PAGE_TITLE - page display title  (default: Incidents Portal)
 *   SN_CREATE_NAV - set to "true" to create an Application + Module entry
 */

import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// ── Config ────────────────────────────────────────────────────────────────────

const SN_INSTANCE  = (process.env.SN_INSTANCE  || '').replace(/\/$/, '')
const SN_USER      = process.env.SN_USER       || ''
const SN_PASS      = process.env.SN_PASS       || ''
const PAGE_NAME    = process.env.SN_PAGE_NAME  || 'incidents_portal'
const PAGE_TITLE   = process.env.SN_PAGE_TITLE || 'Incidents Portal'
const CREATE_NAV   = process.env.SN_CREATE_NAV === 'true'

// ── Validation ────────────────────────────────────────────────────────────────

if (!SN_INSTANCE || !SN_USER || !SN_PASS) {
  console.error('\n[deploy] ✗ Missing required environment variables.\n')
  console.error('  Set the following before running this script:')
  console.error('    SN_INSTANCE=https://dev12345.service-now.com')
  console.error('    SN_USER=admin')
  console.error('    SN_PASS=yourpassword\n')
  process.exit(1)
}

const htmlPath = resolve(__dirname, '../dist-sn/index.html')

if (!existsSync(htmlPath)) {
  console.error('\n[deploy] ✗ dist-sn/index.html not found.')
  console.error('  Run "npm run build:sn" first.\n')
  process.exit(1)
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const AUTH_HEADER = 'Basic ' + Buffer.from(`${SN_USER}:${SN_PASS}`).toString('base64')

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  Accept:         'application/json',
  Authorization:  AUTH_HEADER,
}

async function snFetch(path, options = {}) {
  const url = `${SN_INSTANCE}${path}`
  const res = await fetch(url, {
    ...options,
    headers: { ...JSON_HEADERS, ...(options.headers ?? {}) },
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status} ${res.statusText} — ${url}\n${body.slice(0, 300)}`)
  }

  return res.json()
}

// Escape ServiceNow Jelly expression markers in the HTML bundle.
// Jelly evaluates ${...} and $[...] patterns. In a minified React bundle
// these are rare, but we escape them to be safe.
function escapeJelly(html) {
  return html
    .replace(/\$\{/g,  '$${')   // ${ → $${  (Jelly literal $ escape)
    .replace(/\$\[/g,  '$$[')   // $[ → $$[
}

// ── Step 1: Read the built HTML ───────────────────────────────────────────────

console.log(`\n[deploy] Reading ${htmlPath} …`)
const rawHtml  = readFileSync(htmlPath, 'utf-8')
const safeHtml = escapeJelly(rawHtml)
console.log(`[deploy] Bundle size: ${(safeHtml.length / 1024).toFixed(1)} KB`)

// ── Step 2: Check if the page already exists ──────────────────────────────────

console.log(`[deploy] Checking for existing sys_ui_page "${PAGE_NAME}" …`)

const existingResult = await snFetch(
  `/api/now/table/sys_ui_page?sysparm_query=name=${PAGE_NAME}&sysparm_fields=sys_id,name&sysparm_limit=1`
)

const existing = existingResult?.result?.[0] ?? null

// ── Step 3: Create or update sys_ui_page ─────────────────────────────────────

const pagePayload = {
  name:               PAGE_NAME,
  title:              PAGE_TITLE,
  category:           'general',
  html:               safeHtml,
  client_script:      '',
  processing_script:  '',
}

let pageSysId

if (existing) {
  console.log(`[deploy] Updating existing page (sys_id: ${existing.sys_id}) …`)
  const updated = await snFetch(
    `/api/now/table/sys_ui_page/${existing.sys_id}`,
    { method: 'PATCH', body: JSON.stringify(pagePayload) }
  )
  pageSysId = updated.result.sys_id
  console.log(`[deploy] ✓ Page updated.`)
} else {
  console.log(`[deploy] Creating new sys_ui_page …`)
  const created = await snFetch(
    `/api/now/table/sys_ui_page`,
    { method: 'POST', body: JSON.stringify(pagePayload) }
  )
  pageSysId = created.result.sys_id
  console.log(`[deploy] ✓ Page created (sys_id: ${pageSysId}).`)
}

// ── Step 4 (optional): Create Application menu + Module ──────────────────────

if (CREATE_NAV) {
  console.log(`[deploy] Creating navigation entries …`)

  // Check / create application menu
  const appMenuName  = PAGE_TITLE
  const appMenuCheck = await snFetch(
    `/api/now/table/sys_app_application?sysparm_query=title=${appMenuName}&sysparm_fields=sys_id&sysparm_limit=1`
  )
  let appMenuSysId

  if (appMenuCheck.result?.[0]) {
    appMenuSysId = appMenuCheck.result[0].sys_id
    console.log(`[deploy] Application menu already exists (${appMenuSysId}).`)
  } else {
    const newAppMenu = await snFetch(
      `/api/now/table/sys_app_application`,
      {
        method: 'POST',
        body: JSON.stringify({
          title:  appMenuName,
          hint:   'ServiceNow Incidents Portal',
          order:  100,
          active: true,
          roles:  '',
        }),
      }
    )
    appMenuSysId = newAppMenu.result.sys_id
    console.log(`[deploy] ✓ Application menu created (${appMenuSysId}).`)
  }

  // Check / create module (nav item pointing to the UI page)
  const modName  = PAGE_TITLE
  const modCheck = await snFetch(
    `/api/now/table/sys_app_module?sysparm_query=name=${modName}^application=${appMenuSysId}&sysparm_fields=sys_id&sysparm_limit=1`
  )

  if (modCheck.result?.[0]) {
    console.log(`[deploy] Navigation module already exists — skipping.`)
  } else {
    await snFetch(
      `/api/now/table/sys_app_module`,
      {
        method: 'POST',
        body: JSON.stringify({
          name:        modName,
          application: appMenuSysId,
          link_type:   'DIRECT',
          // direct URL to the UI page
          href:        `${PAGE_NAME}.do`,
          order:       100,
          active:      true,
          roles:       '',
        }),
      }
    )
    console.log(`[deploy] ✓ Navigation module created.`)
  }
}

// ── Done ──────────────────────────────────────────────────────────────────────

console.log(`
╔══════════════════════════════════════════════════════════╗
║  Incidents Portal deployed to ServiceNow                 ║
╠══════════════════════════════════════════════════════════╣
║  URL: ${(SN_INSTANCE + '/' + PAGE_NAME + '.do').padEnd(50)} ║
╚══════════════════════════════════════════════════════════╝
`)
