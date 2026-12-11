import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { useMyFareReports } from "../../hooks/queries";
import { formatDate, kes } from "../../lib/format";

export default function MyReportsPage() {
  const { data, isPending, error, refetch } = useMyFareReports();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My fare reports</h1>
          <p className="mt-1 text-muted">Fares you have reported.</p>
        </div>
        <Link to="/passenger/report-fare" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Report a fare</Link>
      </div>

      <div className="mt-6">
        {isPending ? (
          <Loading label="Loading your reports" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => refetch()} />
        ) : data.length === 0 ? (
          <Empty title="You haven't reported any fares yet" body="Reports you submit will show up here." />
        ) : (
          <ul className="space-y-3">
            {data.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-card p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{r.route?.name ?? "Route"}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                    <span className="truncate">{r.originStage?.name ?? "Origin"}</span>
                    <ArrowRight size={14} className="shrink-0" />
                    <span className="truncate">{r.destinationStage?.name ?? "Destination"}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">{formatDate(r.reportedAt)}</p>
                </div>
                <p className="shrink-0 text-xl font-extrabold text-link">{kes(r.amount)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}