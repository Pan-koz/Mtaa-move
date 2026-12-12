import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Search } from "lucide-react";
import PublicLayout from "../components/layout/PublicLayout";
import { Empty, ErrorBox, Loading } from "../components/shared/states";
import { inputClass } from "../components/auth/fields";
import { useSaccos } from "../hooks/queries";

export default function SaccosPage() {
  const { data, isPending, error, refetch } = useSaccos();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return data ?? [];
    return (data ?? []).filter((s) => `${s.name} ${s.address ?? ""}`.toLowerCase().includes(term));
  }, [data, q]);

  return (
    <PublicLayout>
      <h1 className="text-3xl font-extrabold tracking-tight">SACCOs</h1>
      <p className="mt-1 text-muted">Registered SACCOs and the routes they operate.</p>

      <div className="relative mt-6">
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or location" aria-label="Search SACCOs" className={`${inputClass} pl-10`} />
      </div>

      <div className="mt-6">
        {isPending ? (
          <Loading label="Loading SACCOs" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => refetch()} />
        ) : filtered.length === 0 ? (
          <Empty title={q ? "No SACCOs match your search" : "No SACCOs yet"} body={q ? "Try a different name or location." : "SACCOs will appear here once they are registered."} />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {filtered.map((s) => (
              <li key={s.id} className="rounded-2xl border border-line bg-card p-5">
                <h2 className="font-semibold">{s.name}</h2>
                {s.registrationNumber && <p className="text-xs text-muted">Reg. {s.registrationNumber}</p>}

                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {s.address && <li className="flex items-center gap-2"><MapPin size={14} className="shrink-0" />{s.address}</li>}
                  {s.phone && <li className="flex items-center gap-2"><Phone size={14} className="shrink-0" /><a href={`tel:${s.phone}`} className="hover:text-fg">{s.phone}</a></li>}
                  {s.email && <li className="flex items-center gap-2"><Mail size={14} className="shrink-0" /><a href={`mailto:${s.email}`} className="truncate hover:text-fg">{s.email}</a></li>}
                </ul>

                {s.routes && s.routes.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.routes.map(({ route }) => (
                      <Link key={route.id} to={`/routes/${route.id}`} className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-semibold text-link hover:underline">
                        {route.code ?? route.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </PublicLayout>
  );
}
