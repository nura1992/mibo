import React from 'react'

export default class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, id: string }> {
  state = { hasError: false, id: `corr-${Math.random().toString(36).slice(2,10)}` }
  static getDerivedStateFromError() { return { hasError: true } }
  componentDidCatch(error: any, info: any) { console.error('[MIBO boundary]', error, info) }
  render() {
    if (!this.state.hasError) return this.props.children as any
    return (
      <div className="min-h-[40vh] flex items-center justify-center p-6">
        <div className="max-w-[560px] w-full border border-red-200 bg-red-50 rounded-2xl p-6 text-center">
          <div className="font-black text-danger">Something went wrong</div>
          <div className="text-sm text-muted mt-1">We’ve preserved your data. Copy this ID for support and try again.</div>
          <div className="mono text-xs bg-white border rounded-lg px-3 py-2 mt-3 inline-block">{this.state.id}</div>
          <div className="mt-4 flex justify-center gap-2">
            <button onClick={()=> window.location.reload()} className="px-4 py-2 bg-navy text-white rounded-xl text-sm font-semibold">Reload</button>
            <button onClick={()=> { this.setState({ hasError:false }) }} className="px-4 py-2 bg-white border rounded-xl text-sm">Dismiss</button>
          </div>
        </div>
      </div>
    )
  }
}
