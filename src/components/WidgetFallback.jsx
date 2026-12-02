export default function WidgetFallback({ resetErrorBoundary }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4">
      <h2 className="font-semibold text-red-900">Reviews unavailable</h2>
      <p className="mt-1 text-sm text-red-800">This widget could not be displayed.</p>
      {resetErrorBoundary && (
        <button
          type="button"
          onClick={resetErrorBoundary}
          className="mt-3 rounded-lg border border-red-300 px-3 py-1 text-sm"
        >
          Try again
        </button>
      )}
    </div>
  )
}
