export default function AppFallback() {
  return (
    <div role="alert" className="mx-auto mt-20 max-w-md p-6 text-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-slate-600">Please reload the page.</p>
      <button
        onClick={() => window.location.reload()}
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white"
      >
        Reload
      </button>
    </div>
  )
}