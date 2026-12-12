import Stat from "../../components/shared/Stat";
import { useAuth } from "../../context/AuthContext";
import { useFareReports, useRoutes, useSaccoComplaints, useAdminSaccos } from "../../hooks/queries";

export default function AdminHome() {
  const { user } = useAuth();
  const saccos = useAdminSaccos();
  const routes = useRoutes();
  const complaints = useSaccoComplaints();
  const reports = useFareReports();

  const val = (q: { isPending: boolean; data?: unknown[] }) => (q.isPending ? "…" : (q.data?.length ?? 0));
  const open = (complaints.data ?? []).filter((c) => c.status === "PENDING" || c.status === "UNDER_REVIEW").length;

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {user?.fullName.split(" ")[0]}</h1>
      <p className="mt-1 text-muted">Platform overview.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="SACCOs" value={val(saccos)} to="/admin/saccos" />
        <Stat label="Routes" value={val(routes)} to="/admin/routes" />
        <Stat label="Fare reports" value={val(reports)} to="/admin/analytics" />
        <Stat label="Open complaints" value={complaints.isPending ? "…" : open} to="/admin/complaints" />
      </div>
    </>
  );
}
