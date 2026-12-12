import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDrivers, useSaccoComplaints, useVehicles } from "../../hooks/queries";

function Stat({ label, value, to }: { label: string; value: number | string; to: string }) {
  return (
    <Link to={to} className="rounded-2xl border border-line bg-card p-5 hover:border-brand-500">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-link">{value}</p>
    </Link>
  );
}

export default function SaccoHome() {
  const { user } = useAuth();
  const saccoId = user?.saccoId ?? "";
  const vehicles = useVehicles(saccoId);
  const drivers = useDrivers(saccoId);
  const complaints = useSaccoComplaints();

  const v = (vehicles.data ?? []).filter((x) => x.saccoId === saccoId);
  const d = (drivers.data ?? []).filter((x) => x.saccoId === saccoId);
  const open = (complaints.data ?? []).filter((c) => c.status === "PENDING" || c.status === "UNDER_REVIEW").length;
  const dash = (loading: boolean, n: number) => (loading ? "…" : n);

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {user?.fullName.split(" ")[0]}</h1>
      <p className="mt-1 text-muted">Here is where your SACCO stands today.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Vehicles" value={dash(vehicles.isPending, v.length)} to="/sacco/vehicles" />
        <Stat label="Active vehicles" value={dash(vehicles.isPending, v.filter((x) => x.status === "ACTIVE").length)} to="/sacco/vehicles" />
        <Stat label="Drivers" value={dash(drivers.isPending, d.length)} to="/sacco/drivers" />
        <Stat label="Open complaints" value={dash(complaints.isPending, open)} to="/sacco/complaints" />
      </div>
      {(vehicles.error || drivers.error || complaints.error) && (
        <p className="mt-4 text-sm text-muted">Some figures couldn't be loaded. Open each section for details.</p>
      )}
    </>
  );
}
