import { Link, NavLink, Outlet } from "react-router-dom";
import { Bus, LogOut } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "../../context/AuthContext";
import { BRAND } from "../../lib/brand";
import type { UserRole } from "../../types/auth";

const NAV: Record<UserRole, { to: string; label: string; end?: boolean }[]> = {
  PASSENGER: [
    { to: "/passenger", label: "Dashboard", end: true },
    { to: "/passenger/report-fare", label: "Report a fare" },
    { to: "/passenger/reports", label: "My reports" },
    { to: "/passenger/complaints/new", label: "File a complaint" },
    { to: "/passenger/complaints", label: "My complaints", end: true },
    { to: "/routes", label: "Browse routes" },
  ],
  SACCO_ADMIN: [
    { to: "/sacco", label: "Dashboard", end: true },
    { to: "/sacco/vehicles", label: "Vehicles" },
    { to: "/sacco/drivers", label: "Drivers" },
    { to: "/sacco/complaints", label: "Complaints" },
  ],
   SYSTEM_ADMIN: [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/saccos", label: "SACCOs" },
    { to: "/admin/routes", label: "Routes" },
    { to: "/admin/complaints", label: "Complaints" },
    { to: "/admin/analytics", label: "Analytics" },
  ],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  if (!user) return null; // ProtectedRoute guarantees a user; 

  return (
    <div className="min-h-screen bg-surface text-fg">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <Bus size={18} />
            </span>
            <span className="hidden sm:inline">{BRAND}</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted md:inline">{user.fullName}</span>
            <ThemeToggle tone="surface" />
            <button onClick={logout} className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-semibold hover:bg-tint">
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-2">
          {NAV[user.role].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-tint text-link" : "text-muted hover:text-fg"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}