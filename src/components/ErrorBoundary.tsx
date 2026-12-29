import React from 'react'

type Props = { children: React.ReactNode }
type State = { hasError: boolean; id: string; error?: any }

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, id: `corr-${Math.random().toString(36).slice(2,10)}` }
  static getDerivedStateFromError(error: any): Partial<State> {
    return { hasError: true, error }
  }
  componentDidCatch(error: any, info: any) {
    // preserve evidence — do not swallow
    console.error('[MIBO boundary]', error, info, 'id', this.state.id)
    // stash last error in session for support
    try { sessionStorage.setItem('mibo:last-error', JSON.stringify({ id: this.state.id, message: String(error?.message || error), stack: String(error?.stack || '').slice(0, 2000), time: new Date().toISOString() })) } catch {}
  }
  handleReset = () => {
    // Dismiss — reset boundary without wiping data
    this.setState({ hasError: false, error: undefined, id: `corr-${Math.random().toString(36).slice(2,10)}` })
  }
  handleHardReset = () => {
    // If store is corrupt, user can clear persisted queue and retry — data is preserved on server per §12
    try {
      // keep auth, clear only store cache
      localStorage.removeItem('mibo-store-v2')
      sessionStorage.removeItem('mibo:last-error')
    } catch {}
    window.location.reload()
  }
  render() {
    if (!this.state.hasError) return this.props.children as any
    return (
      <div className="min-h-[40vh] flex items-center justify-center p-6">
        <div className="max-w-[560px] w-full border border-red-200 bg-red-50 rounded-2xl p-6 text-center">
          <div className="font-black text-danger">Something went wrong</div>
          <div className="text-sm text-muted mt-1">We’ve preserved your data. Copy this ID for support and try again.</div>
          <div className="mono text-xs bg-white border rounded-lg px-3 py-2 mt-3 inline-block select-all">{this.state.id}</div>
          {this.state.error && <div className="text-xs text-muted mt-2 mono max-w-full truncate">{String(this.state.error?.message || this.state.error).slice(0, 200)}</div>}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button onClick={() => window.location.reload()} className="px-4 py-2 bg-navy text-white rounded-xl text-sm font-semibold">Reload</button>
            <button onClick={this.handleReset} className="px-4 py-2 bg-white border rounded-xl text-sm">Dismiss</button>
            <button onClick={this.handleHardReset} className="px-4 py-2 bg-white border border-amber-200 text-amber-700 rounded-xl text-sm">Clear cache & reload</button>
          </div>
          <div className="text-[11px] text-muted mt-3">Dismiss retries without losing local queue • Clear cache only wipes local draft cache — server ledger is intact</div>
        </div>
      </div>
    )
  }
}
