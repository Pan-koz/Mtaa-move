import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bus } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "../../context/AuthContext";
import { BRAND } from "../../lib/brand";
import { homeFor } from "../../lib/roles";

export default function PublicLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-surface text-fg">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <Bus size={18} />
            </span>
            {BRAND}
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/routes" className="hidden px-3 py-2 text-sm font-medium text-muted hover:text-fg sm:block">Routes</Link>
            <ThemeToggle tone="surface" />
            {user ? (
              <Link to={homeFor(user.role)} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 text-sm font-medium hover:text-link">Log in</Link>
                <Link to="/register" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Sign up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
    </div>
  );
}