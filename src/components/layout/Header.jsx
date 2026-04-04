import { LayoutGrid, RefreshCw, FlaskConical } from 'lucide-react'
import { ThemeToggle } from '../ui/ThemeToggle.jsx'

const IS_MOCK = import.meta.env.VITE_USE_MOCK_DATA !== 'false'

export function Header({ onRefresh, isRefreshing, lastUpdated, sidebarOpen, onToggleSidebar }) {
  return (
    <header className="flex-none h-14 flex items-center justify-between px-4 gap-4"
      style={{ background: 'var(--bg-sidebar)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      {/* Left: logo + title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-sidebar)] hover:bg-white/10 transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <LayoutGrid className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center flex-none">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9V8h2v9zm4 0h-2V8h2v9z"/>
            </svg>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white leading-none">Incidents Portal</p>
            <p className="text-xs text-[var(--text-sidebar)] opacity-70 leading-none mt-0.5">ServiceNow</p>
          </div>
        </div>
      </div>

      {/* Right: mock badge + last updated + refresh + theme */}
      <div className="flex items-center gap-2">
        {IS_MOCK && (
          <span className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-medium border border-amber-400/30">
            <FlaskConical className="w-3 h-3" />
            Demo Mode
          </span>
        )}
        {lastUpdated && (
          <span className="hidden lg:block text-xs text-[var(--text-sidebar)] opacity-60">
            Updated {lastUpdated}
          </span>
        )}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-sidebar)] hover:bg-white/10 transition-colors disabled:opacity-40"
          title="Refresh incidents"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
        <ThemeToggle />
      </div>
    </header>
  )
}
