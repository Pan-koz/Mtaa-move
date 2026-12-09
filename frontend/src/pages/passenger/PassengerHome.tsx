import { Link } from "react-router-dom";
import { MapPin, Receipt } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const actions = [
  { to: "/passenger/report-fare", icon: Receipt, title: "Report a fare", body: "Tell others what you paid for a trip." },
  { to: "/routes", icon: MapPin, title: "Browse routes", body: "See stages and typical fares before you travel." },
];

export default function PassengerHome() {
  const { user } = useAuth();
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Hello, {user?.fullName.split(" ")[0]}</h1>
      <p className="mt-1 text-muted">What would you like to do today?</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {actions.map((a) => (
          <Link key={a.to} to={a.to} className="rounded-2xl border border-line bg-card p-6 hover:border-brand-500">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-link"><a.icon size={20} /></span>
            <h2 className="mt-4 font-semibold">{a.title}</h2>
            <p className="mt-1 text-sm text-muted">{a.body}</p>
          </Link>
        ))}
      </div>
    </>
  );
}