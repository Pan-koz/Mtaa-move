import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import Modal from "../../components/shared/Modal";
import PageHeader from "../../components/shared/PageHeader";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { Field, ServerError, SubmitButton, inputClass } from "../../components/auth/fields";
import { useAuth } from "../../context/AuthContext";
import { useCreateVehicle, useRoutes, useUpdateVehicle, useVehicles } from "../../hooks/queries";
import { VEHICLE_STATUSES } from "../../lib/labels";
import { isValidPlate, normalizePlate } from "../../lib/plate";
import type { Vehicle, VehicleStatus } from "../../types/api";

const statusStyle: Record<VehicleStatus, string> = {
  ACTIVE: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-300",
  INACTIVE: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300",
  UNDER_MAINTENANCE: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
};

function VehicleForm({ saccoId, vehicle, onDone }: { saccoId: string; vehicle?: Vehicle; onDone: () => void }) {
  const routes = useRoutes();
  const create = useCreateVehicle();
  const update = useUpdateVehicle();
  const [plate, setPlate] = useState(vehicle?.plateNumber ?? "");
  const [capacity, setCapacity] = useState(vehicle ? String(vehicle.capacity) : "");
  const [status, setStatus] = useState<VehicleStatus>(vehicle?.status ?? "ACTIVE");
  const [routeId, setRouteId] = useState(vehicle?.routeId ?? "");
  const [error, setError] = useState<string | null>(null);
  const busy = create.isPending || update.isPending;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isValidPlate(plate)) return setError("Enter a valid plate number, e.g. KAA 123A.");
    const seats = Number(capacity);
    if (!Number.isInteger(seats) || seats < 1 || seats > 100) return setError("Capacity must be a whole number between 1 and 100.");

    const handlers = { onSuccess: onDone, onError: (err: Error) => setError(err.message) };
    const base = { plateNumber: normalizePlate(plate), capacity: seats, status, routeId: routeId || undefined };
    if (vehicle) update.mutate({ id: vehicle.id, input: base }, handlers);
    else create.mutate({ ...base, saccoId }, handlers);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <ServerError message={error} />
      <Field label="Plate number">
        <input className={inputClass} value={plate} onChange={(e) => setPlate(e.target.value.toUpperCase())} placeholder="KAA 123A" autoFocus />
      </Field>
      <Field label="Seating capacity">
        <input type="number" inputMode="numeric" min="1" max="100" className={inputClass} value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="e.g. 14" />
      </Field>
      <Field label="Status">
        <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as VehicleStatus)}>
          {VEHICLE_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </Field>
      <Field label="Route (optional)">
        <select className={inputClass} value={routeId} disabled={routes.isPending} onChange={(e) => setRouteId(e.target.value)}>
          <option value="">{routes.isPending ? "Loading…" : "No route assigned"}</option>
          {routes.data?.map((r) => <option key={r.id} value={r.id}>{r.code ? `${r.code} · ` : ""}{r.name}</option>)}
        </select>
      </Field>
      <SubmitButton loading={busy}>{vehicle ? "Save changes" : "Add vehicle"}</SubmitButton>
    </form>
  );
}

export default function VehiclesPage() {
  const { user } = useAuth();
  const saccoId = user?.saccoId ?? "";
  const vehicles = useVehicles(saccoId);
  const [editing, setEditing] = useState<Vehicle | "new" | null>(null);
  const list = (vehicles.data ?? []).filter((v) => v.saccoId === saccoId);

  return (
    <>
      <PageHeader
        title="Vehicles"
        subtitle="Your SACCO's fleet."
        action={
          <button onClick={() => setEditing("new")} className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            <Plus size={16} /> Add vehicle
          </button>
        }
      />

      <div className="mt-6">
        {vehicles.isPending ? (
          <Loading label="Loading vehicles" />
        ) : vehicles.error ? (
          <ErrorBox message={vehicles.error.message} onRetry={() => vehicles.refetch()} />
        ) : list.length === 0 ? (
          <Empty title="No vehicles yet" body="Add your first vehicle to get started." />
        ) : (
          <ul className="space-y-3">
            {list.map((v) => (
              <li key={v.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-card p-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold tracking-wide">{v.plateNumber}</p>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyle[v.status]}`}>
                      {VEHICLE_STATUSES.find((s) => s.value === v.status)?.label}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm text-muted">
                    {v.capacity} seats · {v.route?.name ?? "No route"}{v.driver ? ` · ${v.driver.fullName}` : ""}
                  </p>
                </div>
                <button onClick={() => setEditing(v)} className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Edit</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "Add vehicle" : "Edit vehicle"} onClose={() => setEditing(null)}>
          <VehicleForm saccoId={saccoId} vehicle={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </Modal>
      )}
    </>
  );
}
