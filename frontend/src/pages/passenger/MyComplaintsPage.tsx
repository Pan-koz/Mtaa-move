import { Link } from "react-router-dom";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import StatusBadge from "../../components/shared/StatusBadge";
import { useMyComplaints } from "../../hooks/queries";
import { formatDate } from "../../lib/format";
import { complaintTypeLabel } from "../../lib/labels";

export default function MyComplaintsPage() {
  const { data, isPending, error, refetch } = useMyComplaints();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My complaints</h1>
          <p className="mt-1 text-muted">Track the status of complaints you have filed.</p>
        </div>
        <Link to="/passenger/complaints/new" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">File a complaint</Link>
      </div>

      <div className="mt-6">
        {isPending ? (
          <Loading label="Loading your complaints" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => refetch()} />
        ) : data.length === 0 ? (
          <Empty title="No complaints filed" body="If something goes wrong on a trip, you can report it here." />
        ) : (
          <ul className="space-y-3">
            {data.map((c) => (
              <li key={c.id} className="rounded-2xl border border-line bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-semibold">{complaintTypeLabel(c.type)}</h2>
                  <StatusBadge status={c.status} />
                </div>
                <p className="mt-2 whitespace-pre-line text-sm">{c.description}</p>
                <p className="mt-3 text-xs text-muted">
                  {[c.sacco?.name, c.route?.name, c.vehicle?.plateNumber, formatDate(c.createdAt)].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}