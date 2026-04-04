// ServiceNow single-file build config.
// Produces dist-sn/index.html — one self-contained HTML file with all
// JS and CSS inlined. This file is uploaded to ServiceNow as a sys_ui_page
// record, making the portal available at:
//   https://<instance>.service-now.com/incidents_portal.do
//
// Key differences from the default build:
//   • VITE_USE_MOCK_DATA  → false  (always hits the real SN REST API)
//   • VITE_SERVICENOW_BASE_URL → '' (empty = same-origin; SN session handles auth)
//   • VITE_SN_USERNAME/PASSWORD  → '' (credentials not embedded in the bundle)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [
    react(),
    viteSingleFile(),
  ],
  build: {
    outDir: 'dist-sn',
    // Inline every asset regardless of size
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        // Must be a single chunk for viteSingleFile to inline properly
        inlineDynamicImports: true,
        manualChunks: undefined,
      },
    },
  },
  define: {
    // Bake these values into the bundle at build time.
    // Empty base URL  → relative /api/now/... calls → no CORS, SN session auth.
    'import.meta.env.VITE_SERVICENOW_BASE_URL': JSON.stringify(''),
    'import.meta.env.VITE_USE_MOCK_DATA':        JSON.stringify('false'),
    'import.meta.env.VITE_SN_USERNAME':          JSON.stringify(''),
    'import.meta.env.VITE_SN_PASSWORD':          JSON.stringify(''),
  },
})
