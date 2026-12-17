import { Link } from "react-router-dom";
import {
  Bus,
  Flag,
  Receipt,
  ShieldCheck,
  Building2,
  BarChart3,
} from "lucide-react";
import FareChecker from "../components/landing/FareChecker";
import ThemeToggle from "../components/ThemeToggle";
import { useFareReports, useRoutes, useSaccos } from "../hooks/queries";

const BRAND = "MtaaMove";

const IMAGES = {
  hero: "https://res.cloudinary.com/t6ziwlkp/image/upload/v1796629259/__5_nd5dol.jpg",
  story:
    "https://res.cloudinary.com/t6ziwlkp/image/upload/v1796589649/MOOD_Nganya_Kenya_pbh1ne.jpg",
  platform:
    "https://res.cloudinary.com/t6ziwlkp/image/upload/v1796589906/Brawlout_pextij.jpg",
  quote:
    "https://res.cloudinary.com/t6ziwlkp/image/upload/v1796589658/__4_reokw6.jpg",
};

const features = [
  {
    icon: Receipt,
    title: "Fare insights",
    body: "Average, lowest and highest fares reported for every stage pair.",
  },
  {
    icon: Flag,
    title: "Fare reporting",
    body: "Passengers log what they paid in a few taps, right from the stage.",
  },
  {
    icon: ShieldCheck,
    title: "Complaint tracking",
    body: "Overcharging, misconduct and safety issues, tracked from filed to resolved.",
  },
  {
    icon: Building2,
    title: "SACCO tools",
    body: "Manage vehicles, drivers and routes, and respond to complaints.",
  },
  {
    icon: BarChart3,
    title: "Admin oversight",
    body: "Fare trends and complaint patterns across routes and SACCOs.",
  },
];

function Photo({
  src,
  alt,
  className = "photo",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  if (src)
    return (
      <img
        src={src}
        alt={alt}
        className={`object-cover ${className}`}
        loading="lazy"
      />
    );
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 text-white/40 ${className}`}
    >
      <Bus size={64} />
    </div>
  );
}

export default function LandingPage() {
  const routes = useRoutes();
  const saccos = useSaccos();
  const reports = useFareReports();

  const stats =
    routes.data && saccos.data && reports.data
      ? [
          {
            value: routes.data.length,
            label: routes.data.length === 1 ? "Route listed" : "Routes listed",
          },
          {
            value: saccos.data.length,
            label:
              saccos.data.length === 1
                ? "SACCO on the platform"
                : "SACCOs on the platform",
          },
          {
            value: reports.data.length,
            label:
              reports.data.length === 1 ? "Fare reported" : "Fares reported",
          },
        ]
      : null;

  return (
    <div className="bg-surface text-fg">
      {/* HERO */}
      <section className="relative isolate flex min-h-[92vh] flex-col text-white">
        <Photo
          src={IMAGES.hero}
          alt="A decorated matatu at a Nairobi stage"
          className="absolute inset-0 -z-10 h-full w-full"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500">
              <Bus size={20} />
            </span>
            {BRAND}
          </Link>
          <nav className="hidden gap-8 text-sm text-white/80 md:flex">
            <a href="#platform" className="hover:text-white">
              Platform
            </a>
            <a href="#check-fare" className="hover:text-white">
              Check a fare
            </a>
            <Link to="/routes" className="hover:text-white">
              Routes
            </Link>
            <Link to="/saccos" className="hover:text-white">
              SACCOs
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/login"
              className="px-3 py-2 text-sm font-medium hover:text-accent-500"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-100"
            >
              Sign up
            </Link>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-500">
            Built for the commuter
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Every fare, out in the open.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            See what passengers really pay on every route, report overcharging,
            and hold SACCOs accountable, all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/register"
              className="rounded-full bg-brand-500 px-7 py-3 font-semibold text-white hover:bg-brand-400"
            >
              Report a fare
            </Link>
            <a
              href="#check-fare"
              className="rounded-full border border-white/40 px-7 py-3 font-semibold hover:bg-white/10"
            >
              Check a fare
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 bg-ink/40 backdrop-blur">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-sm font-semibold tracking-wide sm:grid-cols-3">
            <p>Know the fare.</p>
            <p>Report the overcharge.</p>
            <p>Hold operators to account.</p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:grid-cols-2">
        <Photo
          src={IMAGES.story}
          alt="Passengers boarding at a stage"
          className="aspect-[4/5] w-full rounded-3xl"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-link">
            More than an app
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Fair fares start with shared information.
          </h2>
          <p className="mt-5 text-lg text-muted">
            Fares change with weather, time of day and who's asking. {BRAND}{" "}
            gives passengers a shared, crowd-sourced record of what trips
            actually cost, and gives SACCOs and regulators the data to act on
            it.
          </p>
          <Link
            to="/routes"
            className="mt-8 inline-block font-semibold text-link hover:underline"
          >
            Browse routes →
          </Link>
        </div>
      </section>

      {/* FARE CHECKER */}
      <section id="check-fare" className="scroll-mt-4 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-500">
              Try it now
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              What should this trip cost?
            </h2>
            <p className="mt-5 text-lg text-white/70">
              Pick a route and your stages to see the typical fare before you
              board. No account needed.
            </p>
          </div>
          <FareChecker />
        </div>
      </section>

      {/* PLATFORM */}
      <section
        id="platform"
        className="mx-auto grid max-w-6xl scroll-mt-4 items-center gap-12 px-4 py-24 md:grid-cols-2"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-link">
            One platform. Real accountability.
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Everything riders, SACCOs and admins need.
          </h2>
          <ul className="mt-8 space-y-5">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-link">
                  <f.icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-muted">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Photo
          src={IMAGES.platform}
          alt="Dashboard overview"
          className="aspect-[4/5] w-full rounded-3xl"
        />
      </section>

      {/* STATS (real counts from the API) */}
      {stats && (
        <section className="bg-brand-700 text-white">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              Growing with every report.
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-4xl font-extrabold md:text-5xl">
                    {s.value.toLocaleString("en-KE")}
                  </p>
                  <p className="mt-1 text-brand-100">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STATEMENT */}
      <section className="relative isolate overflow-hidden text-white">
        <Photo
          src={IMAGES.quote}
          alt="Nairobi at sunset"
          className="absolute inset-0 -z-10 h-full w-full"
        />
        <div className="absolute inset-0 -z-10 bg-ink/70" />
        <div className="mx-auto max-w-4xl px-4 py-28 text-center">
          <p className="text-3xl font-extrabold leading-tight md:text-5xl">
            When fares are visible, everyone on the road is held to the same
            standard.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-link">
          Get started
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Let's make every ride fair.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Create a free passenger account, or log in as a SACCO to manage your
          fleet and respond to riders.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/register"
            className="rounded-full bg-brand-600 px-8 py-3 font-semibold text-white hover:bg-brand-700"
          >
            Create account
          </Link>
          <Link
            to="/login"
            className="rounded-full border border-line px-8 py-3 font-semibold hover:bg-tint"
          >
            SACCO login
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm md:flex-row">
          <Link to="/" className="flex items-center gap-2 font-bold text-white">
            <Bus size={18} /> {BRAND}
          </Link>
          <nav className="flex gap-6">
            <a href="#platform" className="hover:text-white">
              Platform
            </a>
            <Link to="/routes" className="hover:text-white">
              Routes
            </Link>
            <Link to="/saccos" className="hover:text-white">
              SACCOs
            </Link>
            <Link to="/login" className="hover:text-white">
              Log in
            </Link>
          </nav>
          <p>
            © {new Date().getFullYear()} {BRAND}. Built for Kenya.
          </p>
        </div>
      </footer>
    </div>
  );
}
