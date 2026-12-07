import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Mock data for the landing page demo.
 * TODO: replace with real calls once the API client exists, e.g.
 *   GET /routes            -> routes with stages
 *   GET /fare-reports/stats?routeId=&originStageId=&destinationStageId=
 * Remember Prisma Decimal values arrive as strings, so parse before formatting.
 */
type Stage = { id: string; name: string };
type RouteData = { id: string; name: string; stages: Stage[] };

const ROUTES: RouteData[] = [
  {
    id: "r1",
    name: "Route 23 · Nairobi – Thika",
    stages: [
      { id: "s1", name: "Nairobi CBD" },
      { id: "s2", name: "Roysambu" },
      { id: "s3", name: "Githurai 45" },
      { id: "s4", name: "Ruiru" },
      { id: "s5", name: "Thika" },
    ],
  },
  {
    id: "r2",
    name: "Route 46 · Nairobi – Kikuyu",
    stages: [
      { id: "s6", name: "Nairobi CBD" },
      { id: "s7", name: "Kangemi" },
      { id: "s8", name: "Kikuyu" },
    ],
  },
];

const kes = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0,
});

const selectClass =
  "mt-1 w-full rounded-lg border border-line bg-card text-fg px-3 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-200 disabled:opacity-60";

export default function FareChecker() {
  const [routeId, setRouteId] = useState("");
  const [originId, setOriginId] = useState("");
  const [destId, setDestId] = useState("");

  const route = ROUTES.find((r) => r.id === routeId);
  const stages = route?.stages ?? [];

  // Placeholder estimate: replace with average/min/max from the API.
  const stats = useMemo(() => {
    if (!route || !originId || !destId) return null;
    const a = stages.findIndex((s) => s.id === originId);
    const b = stages.findIndex((s) => s.id === destId);
    const hops = Math.abs(a - b);
    const avg = 50 + hops * 40;
    return { avg, min: avg - 20, max: avg + 30, reports: 12 + hops * 7 };
  }, [route, stages, originId, destId]);

  const onRouteChange = (id: string) => {
    setRouteId(id);
    setOriginId("");
    setDestId("");
  };

  return (
    <div className="rounded-2xl border border-line bg-card text-fg p-6 shadow-lg">
      <h2 className="text-lg font-bold">Check a fare</h2>
      <p className="text-sm text-muted">See what passengers recently paid.</p>

      <div className="mt-4 space-y-3">
        <label className="block text-sm font-medium">
          Route
          <select className={selectClass} value={routeId} onChange={(e) => onRouteChange(e.target.value)}>
            <option value="">Select a route</option>
            {ROUTES.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium">
            From
            <select
              className={selectClass}
              value={originId}
              disabled={!route}
              onChange={(e) => {
                setOriginId(e.target.value);
                if (e.target.value === destId) setDestId("");
              }}
            >
              <option value="">Origin</option>
              {stages.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            To
            <select
              className={selectClass}
              value={destId}
              disabled={!originId}
              onChange={(e) => setDestId(e.target.value)}
            >
              <option value="">Destination</option>
              {stages
                .filter((s) => s.id !== originId)
                .map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-tint p-4">
        {stats ? (
          <>
            <p className="text-sm text-link">Average reported fare</p>
            <p className="text-3xl font-extrabold text-link">{kes.format(stats.avg)}</p>
            <p className="mt-1 text-sm text-muted">
              Range {kes.format(stats.min)} – {kes.format(stats.max)} · {stats.reports} reports
            </p>
            <p className="mt-2 text-xs text-muted">Sample data for demo purposes.</p>
          </>
        ) : (
          <p className="text-sm text-muted">Select a route and stages to see the typical fare.</p>
        )}
      </div>

      <Link
        to="/register"
        className="mt-4 block rounded-lg bg-brand-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-700"
      >
        Paid a different amount? Report it
      </Link>
    </div>
  );
}