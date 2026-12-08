import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/** Temporary landing spot per role. Replaced by the real dashboards next. */
export default function DashboardPlaceholder({ title }: { title: string }) {
  const { user, logout } = useAuth();
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 text-fg">
      <div className="w-full max-w-md rounded-2xl border border-line bg-card p-8 text-center shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-widest text-link">{title}</p>
        <h1 className="mt-2 text-2xl font-extrabold">Hello, {user?.fullName}</h1>
        <p className="mt-1 text-muted">Signed in as {user?.role}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-tint">Home</Link>
          <button onClick={logout} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}