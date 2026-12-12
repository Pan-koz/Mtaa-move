import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import Modal from "../../components/shared/Modal";
import PageHeader from "../../components/shared/PageHeader";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { Field, ServerError, SubmitButton, inputClass } from "../../components/auth/fields";
import { useAuth } from "../../context/AuthContext";
import { useCreateDriver, useDrivers, useUpdateDriver, useVehicles } from "../../hooks/queries";
import { isKenyanPhone, normalizeKenyanPhone } from "../../lib/phone";
import type { Driver, Vehicle } from "../../types/api";

function DriverForm({ saccoId, driver, drivers, vehicles, onDone }: { saccoId: string; driver?: Driver; drivers: Driver[]; vehicles: Vehicle[]; onDone: () => void }) {
  const create = useCreateDriver();
  const update = useUpdateDriver();
  const [fullName, setFullName] = useState(driver?.fullName ?? "");
  const [phone, setPhone] = useState(driver?.phone ?? "");
  const [license, setLicense] = useState(driver?.licenseNumber ?? "");
  const [vehicleId, setVehicleId] = useState(driver?.vehicleId ?? "");
  const [error, setError] = useState<string | null>(null);
  const busy = create.isPending || update.isPending;

  // A vehicle can only have one driver
  const taken = new Set(drivers.filter((d) => d.id !== driver?.id && d.vehicleId).map((d) => d.vehicleId));
  const available = vehicles.filter((v) => !taken.has(v.id));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) return setError("Enter the driver's full name.");
    if (license.trim().length < 3) return setError("Enter the driving licence number.");
    if (phone.trim() && !isKenyanPhone(phone)) return setError("Use a Kenyan phone number, e.g. 0712 345 678.");

    const handlers = { onSuccess: onDone, onError: (err: Error) => setError(err.message) };
    const base = {
      fullName: fullName.trim(),
      licenseNumber: license.trim().toUpperCase(),
      phone: phone.trim() ? normalizeKenyanPhone(phone) : undefined,
      vehicleId: vehicleId || undefined,
    };
    if (driver) update.mutate({ id: driver.id, input: base }, handlers);
    else create.mutate({ ...base, saccoId }, handlers);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <ServerError message={error} />
      <Field label="Full name"><input className={inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} autoFocus /></Field>
      <Field label="Driving licence number"><input className={inputClass} value={license} onChange={(e) => setLicense(e.target.value)} /></Field>
      <Field label="Phone (optional)" hint="e.g. 0712 345 678"><input type="tel" inputMode="tel" className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
      <Field label="Assigned vehicle (optional)" hint={vehicles.length === 0 ? "Add a vehicle first to assign one." : undefined}>
        <select className={inputClass} value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
          <option value="">Unassigned</option>
          {available.map((v) => <option key={v.id} value={v.id}>{v.plateNumber}</option>)}
        </select>
      </Field>
      <SubmitButton loading={busy}>{driver ? "Save changes" : "Add driver"}</SubmitButton>
    </form>
  );
}

export default function DriversPage() {
  const { user } = useAuth();
  const saccoId = user?.saccoId ?? "";
  const drivers = useDrivers(saccoId);
  const vehicles = useVehicles(saccoId);
  const [editing, setEditing] = useState<Driver | "new" | null>(null);

  const driverList = (drivers.data ?? []).filter((d) => d.saccoId === saccoId);
  const vehicleList = (vehicles.data ?? []).filter((v) => v.saccoId === saccoId);
  const plateFor = (d: Driver) => d.vehicle?.plateNumber ?? vehicleList.find((v) => v.id === d.vehicleId)?.plateNumber;

  return (
    <>
      <PageHeader
        title="Drivers"
        subtitle="Drivers registered with your SACCO."
        action={
          <button onClick={() => setEditing("new")} className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            <Plus size={16} /> Add driver
          </button>
        }
      />

      <div className="mt-6">
        {drivers.isPending ? (
          <Loading label="Loading drivers" />
        ) : drivers.error ? (
          <ErrorBox message={drivers.error.message} onRetry={() => drivers.refetch()} />
        ) : driverList.length === 0 ? (
          <Empty title="No drivers yet" body="Add a driver and assign them to a vehicle." />
        ) : (
          <ul className="space-y-3">
            {driverList.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-card p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{d.fullName}</p>
                  <p className="mt-1 truncate text-sm text-muted">
                    Licence {d.licenseNumber}{d.phone ? ` · ${d.phone}` : ""} · {plateFor(d) ?? "Unassigned"}
                  </p>
                </div>
                <button onClick={() => setEditing(d)} className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Edit</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "Add driver" : "Edit driver"} onClose={() => setEditing(null)}>
          <DriverForm saccoId={saccoId} driver={editing === "new" ? undefined : editing} drivers={driverList} vehicles={vehicleList} onDone={() => setEditing(null)} />
        </Modal>
      )}
    </>
  );
}
