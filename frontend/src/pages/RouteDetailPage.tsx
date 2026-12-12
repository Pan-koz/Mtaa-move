import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PublicLayout from "../components/layout/PublicLayout";
import StageSelects from "../components/fares/StageSelects";
import { Empty, ErrorBox, Loading } from "../components/shared/states";
import { useRouteFareReports, useRoute } from "../hooks/queries";
import { fareStats, kes } from "../lib/format";

export default function RouteDetailPage() {
  const { id } = useParams();
  const route = useRoute(id);
  const [originId, setOriginId] = useState("");
  const [destId, setDestId] = useState("");
  const reports = useRouteFareReports(id, originId, destId);
  

  const stages = useMemo(() => [...(route.data?.stages ?? [])].sort((a, b) => a.sequence - b.sequence), [route.data]);
  const stats = originId && destId && reports.data ? fareStats(reports.data, originId, destId) : null;

  return (
    <PublicLayout>
      <Link to="/routes" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-fg">
        <ArrowLeft size={16} /> All routes
      </Link>

      {route.isPending ? (
        <div className="mt-6"><Loading label="Loading route" /></div>
      ) : route.error ? (
        <div className="mt-6"><ErrorBox message={route.error.message} onRetry={() => route.refetch()} /></div>
      ) : (
        <>
          <div className="mt-4">
            {route.data.code && <span className="mb-2 inline-block rounded-full bg-tint px-2.5 py-0.5 text-xs font-semibold text-link">{route.data.code}</span>}
            <h1 className="text-3xl font-extrabold tracking-tight">{route.data.name}</h1>
            {route.data.description && <p className="mt-1 max-w-2xl text-muted">{route.data.description}</p>}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <section>
              <h2 className="text-lg font-bold">Stages</h2>
              {stages.length === 0 ? (
                <div className="mt-3"><Empty title="No stages listed for this route" /></div>
              ) : (
                <ol className="mt-4 space-y-0">
                  {stages.map((s, i) => (
                    <li key={s.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {i < stages.length - 1 && <span className="absolute left-2.75 top-6 h-full w-px bg-line" aria-hidden />}
                      <span className="z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">{i + 1}</span>
                      <div>
                        <p className="font-medium">{s.name}</p>
                        {s.description && <p className="text-sm text-muted">{s.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            <section className="h-fit rounded-2xl border border-line bg-card p-6">
              <h2 className="text-lg font-bold">Check a fare</h2>
              <p className="mb-4 text-sm text-muted">What passengers have reported paying between two stages.</p>
              <StageSelects stages={stages} originId={originId} destId={destId} onChange={(o, d) => { setOriginId(o); setDestId(d); }} disabled={stages.length < 2} />

              <div className="mt-5 rounded-xl bg-tint p-4">
                {!originId || !destId ? (
                  <p className="text-sm text-muted">Select both stages to see the typical fare.</p>
                ) : reports.isPending ? (
                  <p className="text-sm text-muted">Loading fares…</p>
                ) : reports.error ? (
                  <p className="text-sm text-muted">Fare data isn't available right now.</p>
                ) : stats ? (
                  <>
                    <p className="text-sm text-muted">Average reported fare</p>
                    <p className="text-3xl font-extrabold text-link">{kes(stats.avg)}</p>
                    <p className="mt-1 text-sm text-muted">Range {kes(stats.min)} – {kes(stats.max)} · {stats.count} {stats.count === 1 ? "report" : "reports"}</p>
                  </>
                ) : (
                  <p className="text-sm text-muted">No reports for this trip yet. Be the first to report one.</p>
                )}
              </div>

              <Link to={`/passenger/report-fare?routeId=${id}`} className="mt-4 block rounded-lg bg-brand-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-700">
                Report a fare for this route
              </Link>
            </section>
          </div>
        </>
      )}
    </PublicLayout>
  );
}