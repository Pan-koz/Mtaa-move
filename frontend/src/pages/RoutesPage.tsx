import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import PublicLayout from "../components/layout/PublicLayout";
import { Empty, ErrorBox, Loading } from "../components/shared/states";
import { inputClass } from "../components/auth/fields";
import { useRoutes } from "../hooks/queries";

export default function RoutesPage() {
  const { data, isPending, error, refetch } = useRoutes();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return data ?? [];
    return (data ?? []).filter((r) => `${r.name} ${r.code ?? ""} ${r.description ?? ""}`.toLowerCase().includes(term));
  }, [data, q]);

  return (
    <PublicLayout>
      <h1 className="text-3xl font-extrabold tracking-tight">Routes</h1>
      <p className="mt-1 text-muted">Browse routes, see their stages, and check what passengers pay.</p>

      <div className="relative mt-6">
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or code" aria-label="Search routes" className={`${inputClass} pl-10`} />
      </div>

      <div className="mt-6">
        {isPending ? (
          <Loading label="Loading routes" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => refetch()} />
        ) : filtered.length === 0 ? (
          <Empty title={q ? "No routes match your search" : "No routes yet"} body={q ? "Try a different name or code." : "Routes will appear here once they are added."} />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {filtered.map((r) => (
              <li key={r.id}>
                <Link to={`/routes/${r.id}`} className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-line bg-card p-5 hover:border-brand-500">
                  <div>
                    {r.code && <span className="mb-2 inline-block rounded-full bg-tint px-2.5 py-0.5 text-xs font-semibold text-link">{r.code}</span>}
                    <h2 className="font-semibold">{r.name}</h2>
                    {r.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{r.description}</p>}
                    {r.stages && <p className="mt-2 text-xs text-muted">{r.stages.length} stages</p>}
                  </div>
                  <ChevronRight className="mt-1 shrink-0 text-muted group-hover:text-brand-500" size={20} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PublicLayout>
  );
}