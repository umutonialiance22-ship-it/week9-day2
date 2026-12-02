export default function Spinner() {
  return (
    <div
      role="status"
      className="h-5 w-5 motion-safe:animate-spin rounded-full border-2 border-slate-300 border-t-slate-700"
    >
      <span className="sr-only">Loading…</span>
    </div>
  )
}