import { useState } from "react";
import { Link } from "react-router-dom";
import StageSelects from "../fares/StageSelects";
import { Field, inputClass } from "../auth/fields";
import { useRouteFareReports, useRoute, useRoutes } from "../../hooks/queries";
import { fareStats, kes } from "../../lib/format";

/** Public fare lookup: real routes, stages and crowd-sourced fare reports. */
export default function FareChecker() {
  const routes = useRoutes();
  const [routeId, setRouteId] = useState("");
  const [originId, setOriginId] = useState("");
  const [destId, setDestId] = useState("");

  const route = useRoute(routeId || undefined);
  const reports = useRouteFareReports(routeId, originId, destId);

  const ready = !!routeId && !!originId && !!destId;
  const stats = ready && reports.data ? fareStats(reports.data, originId, destId) : null;

  return (
    <div className="rounded-2xl border border-line bg-card p-6 text-fg shadow-lg">
      <h2 className="text-lg font-bold">Check a fare</h2>
      <p className="text-sm text-muted">See what passengers recently paid.</p>

      <div className="mt-4 space-y-4">
        <Field label="Route" error={routes.error ? "Couldn't load routes right now." : undefined}>
          <select
            className={inputClass}
            value={routeId}
            disabled={routes.isPending}
            onChange={(e) => { setRouteId(e.target.value); setOriginId(""); setDestId(""); }}
          >
            <option value="">{routes.isPending ? "Loading routes…" : "Select a route"}</option>
            {routes.data?.map((r) => (
              <option key={r.id} value={r.id}>{r.code ? `${r.code} · ` : ""}{r.name}</option>
            ))}
          </select>
        </Field>

        <StageSelects
          stages={route.data?.stages ?? []}
          originId={originId}
          destId={destId}
          onChange={(o, d) => { setOriginId(o); setDestId(d); }}
          disabled={!routeId || route.isPending}
        />
      </div>

      <div className="mt-5 rounded-xl bg-tint p-4" aria-live="polite">
        {!ready ? (
          <p className="text-sm text-muted">Select a route and stages to see the typical fare.</p>
        ) : reports.isPending ? (
          <p className="text-sm text-muted">Loading fares…</p>
        ) : reports.error ? (
          <p className="text-sm text-muted">Fare data isn't available right now.</p>
        ) : stats ? (
          <>
            <p className="text-sm text-muted">Average reported fare</p>
            <p className="text-3xl font-extrabold text-link">{kes(stats.avg)}</p>
            <p className="mt-1 text-sm text-muted">
              Range {kes(stats.min)} – {kes(stats.max)} · {stats.count} {stats.count === 1 ? "report" : "reports"}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted">No reports for this trip yet. Be the first to report one.</p>
        )}
      </div>

      <Link
        to={`/passenger/report-fare${routeId ? `?routeId=${routeId}` : ""}`}
        className="mt-4 block rounded-lg bg-brand-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-700"
      >
        Paid a different amount? Report it
      </Link>
    </div>
  );
}