import { useState } from "react"

export default function ReviewsWidget() {
  const [crash, setCrash] = useState(false)

  if (crash) {
    throw new Error("boom")
  }

  return (
    <section className="rounded-lg border bg-white p-4">
      <h2 className="font-semibold">Reviews</h2>
      <p className="mt-1 text-sm text-slate-600">Customers love this shop.</p>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" onChange={(e) => setCrash(e.target.checked)} />
        Crash this widget
      </label>
    </section>
  )
}