// Idempotency + offline queue simulation — blueprint §14, §25-26
// Every financial/stock mutation must carry idempotency_key and be server-verified

export type QueueItem = {
  id: string
  localSeq: number
  type: string
  branch: string
  till: string
  amount?: number
  createdAt: string
  idempotencyKey: string
  payloadHash: string
  status: 'pending' | 'synced' | 'failed_conflict' | 'retrying'
  attempts: number
  error?: string
}

const LS_KEY = 'mibo.offlineQueue'
const LS_SEQ = 'mibo.localSeq'
const LS_SYNC = 'mibo.lastSync'

export function hashPayload(obj: any): string {
  const s = JSON.stringify(obj)
  let h = 0
  for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0 }
  return Math.abs(h).toString(36).slice(0, 12)
}

export function nextSeq(tillId = 'Till 01'): number {
  const key = `${LS_SEQ}.${tillId.replace(/\s+/g, '_')}`
  const n = Number(localStorage.getItem(key) || '1000') + 1
  localStorage.setItem(key, String(n))
  return n
}

export function makeIdempotencyKey(tenant: string, branch: string, till: string, localSeq: number, eventId: string): string {
  return `${tenant}:${branch}:${till}:${localSeq}:${eventId}`.toLowerCase().replace(/\s+/g, '-')
}

export function loadQueue(): QueueItem[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') } catch { return [] }
}

export function saveQueue(q: QueueItem[]) { localStorage.setItem(LS_KEY, JSON.stringify(q)) }

export function enqueue(item: Omit<QueueItem, 'idempotencyKey' | 'payloadHash' | 'createdAt' | 'status' | 'attempts' | 'error'> & { payload: any }) {
  const q = loadQueue()
  const payloadHash = hashPayload(item.payload)
  const idempotencyKey = makeIdempotencyKey('bulkmart_ikeja', item.branch, item.till, item.localSeq, item.id)
  const next: QueueItem = {
    id: item.id,
    localSeq: item.localSeq,
    type: item.type,
    branch: item.branch,
    till: item.till,
    amount: item.amount,
    createdAt: new Date().toISOString(),
    idempotencyKey,
    payloadHash,
    status: navigator.onLine ? 'retrying' : 'pending',
    attempts: 0,
  }
  q.unshift(next)
  saveQueue(q)
  return next
}

export function simulateSync(): { synced: number, failed: number } {
  const q = loadQueue()
  if (!navigator.onLine) return { synced: 0, failed: 0 }
  let synced = 0, failed = 0
  q.forEach(item => {
    if (item.status === 'pending' || item.status === 'retrying') {
      // Simulate server idempotency: 92% success, 5% conflict (price changed), 3% network
      const r = Math.random()
      if (r < 0.92) { item.status = 'synced'; item.attempts++; synced++; }
      else if (r < 0.97) { item.status = 'failed_conflict'; item.error = 'Price changed since cached — require confirm'; item.attempts++; failed++; }
      else { item.attempts++; /* keep retrying */ }
    }
  })
  saveQueue(q)
  localStorage.setItem(LS_SYNC, new Date().toISOString())
  return { synced, failed }
}

export function retryFailed() {
  const q = loadQueue()
  q.forEach(i => { if (i.status === 'failed_conflict') { i.status = 'retrying'; i.error = undefined } })
  saveQueue(q)
  return simulateSync()
}

export function getLastSync(): string | null { return localStorage.getItem(LS_SYNC) }
