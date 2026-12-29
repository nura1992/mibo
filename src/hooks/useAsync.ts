import { useEffect, useState, useCallback } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function useAsync<T>(factory: () => Promise<T>, deps: any[] = []) {
  const [status, setStatus] = useState<Status>('loading')
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [correlationId, setCorrelationId] = useState(() => `corr-${Math.random().toString(36).slice(2,10)}`)

  const reload = useCallback(() => {
    setStatus('loading')
    setError(null)
    // new correlation per attempt
    setCorrelationId(`corr-${Math.random().toString(36).slice(2,10)}`)
    let p: Promise<T>
    try {
      p = factory()
    } catch (e: any) {
      setError(e?.message || 'Failed to load')
      setStatus('error')
      return
    }
    p.then(d => { setData(d); setStatus('success') }).catch(e => { setError(e?.message || 'Failed to load'); setStatus('error') })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => { reload() }, [reload])

  return { status, data, error, correlationId, reload, isLoading: status==='loading', isError: status==='error' }
}

// Simulate ledger fetch with 600ms delay + 6% failure to exercise skeletons/error states
export function simulateFetch<T>(data: T, opts: { delay?: number, failRate?: number } = {}): Promise<T> {
  const delay = opts.delay ?? 600
  const failRate = opts.failRate ?? 0.0 // default no fail; error can be forced per-page via { failRate: 0.12 }
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failRate) reject(new Error('Network timeout — preserved, retryable. Queue intact.'))
      else resolve(data)
    }, delay)
  })
}
