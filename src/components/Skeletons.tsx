import { Card } from './ui'

// Reusable skeletons — shown while ledger/API is loading; respects perf budget §13 (skeleton + code-split)
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-[#E5E7EB]/70 rounded ${className}`} />
}

export function TableSkeleton({ rows = 6, cols = 6 }: { rows?: number, cols?: number }) {
  return (
    <Card className="overflow-hidden">
      <div className="p-4 flex gap-2 flex-wrap">
        <Skeleton className="h-9 flex-1 min-w-[240px]" />
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-9 w-24" />
      </div>
      <div className="border-t">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-3 px-4 py-3 border-b last:border-0 items-center">
            {Array.from({ length: cols }).map((__, j) => (
              <Skeleton key={j} className={`h-4 ${j===0? 'flex-1':'w-24'}`} />
            ))}
          </div>
        ))}
      </div>
      <div className="p-3 flex justify-between border-t">
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-4 w-20" />
      </div>
    </Card>
  )
}

export function ChartSkeleton() {
  return (
    <Card className="p-5">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="h-[260px] w-full mt-4 rounded-xl" />
      <div className="flex gap-2 mt-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-24" />
      </div>
    </Card>
  )
}

export function KPISkeleton() {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_,i)=>(
        <Card key={i} className="p-4 space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-3 w-48" />
          <Skeleton className="h-1 w-full rounded-full" />
        </Card>
      ))}
    </div>
  )
}

export function PageShell({ children, title, subtitle }: { children: React.ReactNode, title?: string, subtitle?: string }) {
  if (!title) return <>{children}</>
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[22px] font-black text-navy">{title}</h1>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

// Empty state with next action — blueprint §15 UX pattern
export function EmptyState({ title, desc, action, icon }: { title: string, desc: string, action?: React.ReactNode, icon?: string }) {
  return (
    <div className="py-14 text-center border-2 border-dashed rounded-2xl bg-soft/40">
      {icon && <div className="text-3xl mb-3">{icon}</div>}
      <div className="text-sm font-bold text-navy">{title}</div>
      <div className="text-xs text-muted mt-1 max-w-[520px] mx-auto px-4 leading-5">{desc}</div>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

// Error state — never silently fail; preserve evidence per §12/26
export function ErrorState({ title, desc, retry, correlationId }: { title: string, desc: string, retry?: ()=>void, correlationId?: string }) {
  return (
    <div className="py-10 text-center border border-red-200 rounded-2xl bg-red-50">
      <div className="text-sm font-bold text-danger">⚠️ {title}</div>
      <div className="text-xs text-muted mt-1 max-w-[560px] mx-auto px-4">{desc}</div>
      {correlationId && <div className="text-[11px] mono text-muted mt-2">Correlation ID: {correlationId}</div>}
      {retry && <button onClick={retry} className="mt-4 px-4 py-2 bg-white border rounded-xl text-sm font-semibold hover:bg-soft">Retry</button>}
    </div>
  )
}
