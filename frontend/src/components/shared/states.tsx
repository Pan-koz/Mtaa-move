export function Loading({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="space-y-3">
      <div className="h-6 w-1/3 animate-pulse rounded bg-tint" />
      <div className="h-24 animate-pulse rounded-xl bg-tint" />
      <div className="h-24 animate-pulse rounded-xl bg-tint" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-5 text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
      <p className="font-semibold">Something went wrong</p>
      <p className="mt-1 text-sm">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-3 rounded-lg border border-current px-3 py-1.5 text-sm font-semibold hover:bg-red-100/50 dark:hover:bg-red-500/10">
          Try again
        </button>
      )}
    </div>
  );
}

export function Empty({ title, body }: { title: string; body?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line p-10 text-center">
      <p className="font-semibold">{title}</p>
      {body && <p className="mt-1 text-sm text-muted">{body}</p>}
    </div>
  );
}