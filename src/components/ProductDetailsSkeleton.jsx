export default function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="motion-safe:animate-pulse mx-auto grid max-w-4xl gap-8 p-4 md:grid-cols-2"
    >
      <div className="aspect-square rounded-xl bg-slate-200" aria-hidden="true" />
      <div className="space-y-4" aria-hidden="true">
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-5 w-1/4 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-2/3 rounded bg-slate-200" />
        <div className="h-10 w-40 rounded-lg bg-slate-200" />
      </div>
      <span className="sr-only">Loading product…</span>
    </div>
  )
}