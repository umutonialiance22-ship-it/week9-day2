import { useState } from "react"
import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { ErrorBoundary } from "react-error-boundary"
import ProductGridSkeleton from "./ProductGridSkeleton"
import ErrorState from "./ErrorState"
import EmptyState from "./EmptyState"
import Spinner from "./Spinner"
import ReviewsWidget from "./ReviewsWidget"
import WidgetFallback from "./WidgetFallback"
import { useDelayedFlag } from "../hooks/useDelayedFlag"

const categories = ["all", "smartphones", "laptops", "fragrances", "groceries"]

async function fetchProducts({ category, query }) {
  let url = "https://dummyjson.com/products?limit=12"

  if (query) {
    url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
  } else if (category !== "all") {
    url = `https://dummyjson.com/products/category/${category}`
  }

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

export default function ProductsView() {
  const [category, setCategory] = useState("all")
  const [query, setQuery] = useState("")

  const { data, status, error, refetch, isFetching } = useQuery({
    queryKey: ["products", category, query],
    queryFn: () => fetchProducts({ category, query }),
    placeholderData: keepPreviousData,
  })

  const showSpinner = useDelayedFlag(isFetching, 300)

  function clearFilters() {
    setCategory("all")
    setQuery("")
  }

  let statusMessage = ""
  if (status === "pending") statusMessage = "Loading products…"
  else if (status === "error" && !data) statusMessage = "Failed to load products"
  else if (data && data.products.length === 0) statusMessage = "No results"
  else if (data) statusMessage = `${data.products.length} products loaded`

  let content

  if (status === "pending") {
    content = <ProductGridSkeleton />
  } else if (status === "error" && !data) {
    content = <ErrorState error={error} onRetry={refetch} title="Couldn't load products" />
  } else if (data.products.length === 0) {
    content = (
      <EmptyState
        icon="🔍"
        title={`No products match "${query || category}"`}
        description="Try a different spelling or remove some filters."
        action={
          <button onClick={clearFilters} className="rounded-lg border px-4 py-2 hover:bg-slate-100">
            Clear filters
          </button>
        }
      />
    )
  } else {
    content = (
      <>
        {status === "error" && (
          <p role="alert" className="mb-3 rounded bg-yellow-50 p-3 text-sm text-yellow-800">
            ⚠️ Couldn't refresh. Showing saved results.
          </p>
        )}
        <div
          aria-busy={isFetching}
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 transition-opacity ${
            isFetching ? "opacity-60" : "opacity-100"
          }`}
        >
          {data.products.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-xl bg-white shadow">
              <img src={p.thumbnail} alt={p.title} className="aspect-square w-full bg-slate-100 object-cover" />
              <div className="p-4">
                <h3 className="font-medium">{p.title}</h3>
                <p className="text-slate-600">${p.price}</p>
              </div>
            </article>
          ))}
        </div>
      </>
    )
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="rounded-lg border px-3 py-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border px-3 py-2"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {showSpinner && <Spinner />}
      </div>

      <p aria-live="polite" className="sr-only">{statusMessage}</p>

      {content}

      <ErrorBoundary FallbackComponent={WidgetFallback} onError={(err) => console.error(err)}>
        <ReviewsWidget />
      </ErrorBoundary>
    </main>
  )
}