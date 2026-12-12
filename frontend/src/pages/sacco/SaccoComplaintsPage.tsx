import { useState } from "react";
import PageHeader from "../../components/shared/PageHeader";
import StatusBadge from "../../components/shared/StatusBadge";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { inputClass } from "../../components/auth/fields";
import { useSaccoComplaints, useUpdateComplaintStatus } from "../../hooks/queries";
import { formatDate } from "../../lib/format";
import { STATUS_LABEL, complaintTypeLabel } from "../../lib/labels";
import type { ComplaintStatus } from "../../types/api";

const STATUSES = Object.keys(STATUS_LABEL) as ComplaintStatus[];

export default function SaccoComplaintsPage({
  title = "Complaints",
  subtitle = "Complaints raised against your SACCO.",
}: { title?: string; subtitle?: string }) {
  const { data, isPending, error, refetch } = useSaccoComplaints();
  const update = useUpdateComplaintStatus();
  const [filter, setFilter] = useState<ComplaintStatus | "ALL">("ALL");

  const list = (data ?? []).filter((c) => filter === "ALL" || c.status === filter);

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        action={
          <select aria-label="Filter by status" className={`${inputClass} w-auto`} value={filter} onChange={(e) => setFilter(e.target.value as ComplaintStatus | "ALL")}>
            <option value="ALL">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
        }
      />

      {update.error && <div className="mt-4"><ErrorBox message={update.error.message} /></div>}

      <div className="mt-6">
        {isPending ? (
          <Loading label="Loading complaints" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => refetch()} />
        ) : list.length === 0 ? (
          <Empty title={filter === "ALL" ? "No complaints" : `No ${STATUS_LABEL[filter as ComplaintStatus].toLowerCase()} complaints`} />
        ) : (
          <ul className="space-y-3">
            {list.map((c) => {
              const saving = update.isPending && update.variables?.id === c.id;
              return (
                <li key={c.id} className="rounded-2xl border border-line bg-card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold">{complaintTypeLabel(c.type)}</h2>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm">{c.description}</p>
                  <p className="mt-3 text-xs text-muted">
                    {[c.route?.name, c.vehicle?.plateNumber, formatDate(c.createdAt)].filter(Boolean).join(" · ")}
                  </p>
                  <label className="mt-4 flex items-center gap-3 text-sm font-medium">
                    Update status
                    <select
                      className={`${inputClass} w-auto py-1.5`}
                      value={c.status}
                      disabled={saving}
                      onChange={(e) => update.mutate({ id: c.id, status: e.target.value as ComplaintStatus })}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                    </select>
                    {saving && <span className="text-xs text-muted">Saving…</span>}
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}