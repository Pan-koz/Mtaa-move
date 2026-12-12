import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

export default function NotFoundPage() {
  return (
    <PublicLayout>
      <div className="py-16 text-center">
        <p className="text-6xl font-extrabold text-link">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="mt-1 text-muted">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Go home</Link>
          <Link to="/routes" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-tint">Browse routes</Link>
        </div>
      </div>
    </PublicLayout>
  );
}
