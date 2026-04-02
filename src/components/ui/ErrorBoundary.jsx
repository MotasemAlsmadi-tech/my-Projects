import { Component } from 'react'
import { AlertTriangle } from 'lucide-react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <AlertTriangle className="w-7 h-7 text-priority-critical" />
          </div>
          <p className="font-semibold text-[var(--text-primary)] mb-1">Something went wrong</p>
          <p className="text-sm text-[var(--text-secondary)]">{this.state.error?.message}</p>
        </div>
      )
    }
    return this.props.children
  }
}
