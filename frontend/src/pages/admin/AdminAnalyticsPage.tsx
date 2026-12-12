import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import PageHeader from "../../components/shared/PageHeader";
import { ErrorBox, Loading } from "../../components/shared/states";
import { useFareReports, useRoutes, useSaccoComplaints } from "../../hooks/queries";
import { COMPLAINT_TYPES, STATUS_LABEL } from "../../lib/labels";
import type { ComplaintStatus } from "../../types/api";

type Row = { name: string; count: number };

function BarCard({ title, data, vertical = false }: { title: string; data: Row[]; vertical?: boolean }) {
  const empty = data.every((d) => d.count === 0);
  const axis = { fill: "var(--color-muted)", fontSize: 12 };
  return (
    <section className="rounded-2xl border border-line bg-card p-5">
      <h2 className="font-bold">{title}</h2>
      {empty ? (
        <p className="py-16 text-center text-sm text-muted">No data yet.</p>
      ) : (
        <div className="mt-4 h-64" role="img" aria-label={title}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout={vertical ? "vertical" : "horizontal"} margin={{ left: vertical ? 16 : 0, right: 8 }}>
              <CartesianGrid stroke="var(--color-line)" strokeDasharray="3 3" vertical={!vertical} horizontal={vertical ? false : true} />
              {vertical ? (
                <>
                  <XAxis type="number" allowDecimals={false} tick={axis} stroke="var(--color-line)" />
                  <YAxis type="category" dataKey="name" width={120} tick={axis} stroke="var(--color-line)" />
                </>
              ) : (
                <>
                  <XAxis dataKey="name" tick={axis} stroke="var(--color-line)" />
                  <YAxis allowDecimals={false} tick={axis} stroke="var(--color-line)" />
                </>
              )}
              <Tooltip
                cursor={{ fill: "var(--color-tint)" }}
                contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-line)", borderRadius: 8, color: "var(--color-fg)" }}
              />
              <Bar dataKey="count" name="Count" fill="var(--color-brand-500)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default function AdminAnalyticsPage() {
  const complaints = useSaccoComplaints();
  const reports = useFareReports();
  const routes = useRoutes();

  const byType = useMemo<Row[]>(
    () => COMPLAINT_TYPES.map((t) => ({ name: t.label, count: (complaints.data ?? []).filter((c) => c.type === t.value).length })),
    [complaints.data],
  );

  const byStatus = useMemo<Row[]>(
    () => (Object.keys(STATUS_LABEL) as ComplaintStatus[]).map((s) => ({ name: STATUS_LABEL[s], count: (complaints.data ?? []).filter((c) => c.status === s).length })),
    [complaints.data],
  );

  const reportsByRoute = useMemo<Row[]>(() => {
    const names = new Map((routes.data ?? []).map((r) => [r.id, r.name]));
    const counts = new Map<string, number>();
    for (const r of reports.data ?? []) {
      const name = r.route?.name ?? names.get(r.routeId) ?? "Unknown route";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8);
  }, [reports.data, routes.data]);

  const loading = complaints.isPending || reports.isPending;
  const error = complaints.error ?? reports.error;

  return (
    <>
      <PageHeader title="Analytics" subtitle="Complaint and fare reporting activity across the platform." />
      <div className="mt-6">
        {loading ? (
          <Loading label="Loading analytics" />
        ) : error ? (
          <ErrorBox message={error.message} onRetry={() => { complaints.refetch(); reports.refetch(); }} />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <BarCard title="Complaints by type" data={byType} />
            <BarCard title="Complaints by status" data={byStatus} />
            <div className="lg:col-span-2">
              <BarCard title="Most reported routes (fare reports)" data={reportsByRoute} vertical />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
