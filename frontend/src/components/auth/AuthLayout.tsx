import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bus } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

const BRAND = "MtaaMove"; 

const DEFAULT_IMAGE = "https://res.cloudinary.com/t6ziwlkp/image/upload/v1796718462/To_all_the_photographers_who_captured_magic_through_their_lenses_this_year__Thank_you_for_sharing_your_vision_your_creativity_and_your_passion__Your_work_has_inspired_moved_and_connected_us._Here_s_to_another_year_of_freezing_unforgettabl_sog0or.jpg";

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
  image?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Image panel (compact banner on mobile) */}
      <aside className="relative isolate flex min-h-40 flex-col justify-between overflow-hidden bg-ink px-6 py-5 text-white lg:p-12">
        {!imageFailed && (
          <img
            src={image}
            alt="Passengers and matatus at a Nairobi stage"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        )}
        {/* Overlay keeps the text readable on any photo */}
        <div
          className={`absolute inset-0 -z-10 ${
            imageFailed
              ? "bg-linear-to-br from-brand-700 via-brand-600/40 to-accent-500/30"
              : "bg-linear-to-b from-ink/80 via-ink/50 to-ink/90"
          }`}
        />

        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500">
              <Bus size={20} />
            </span>
            {BRAND}
          </Link>
          <ThemeToggle />
        </div>

        <div className="hidden lg:block">
          <h2 className="max-w-md text-5xl font-extrabold leading-tight">Every fare, out in the open.</h2>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Report what you paid, check what others paid, and hold operators accountable.
          </p>
        </div>
        <p className="hidden text-sm text-white/60 lg:block">Built for Kenya's commuters.</p>
      </aside>

      {/* Form side */}
      <main className="flex items-center justify-center bg-surface px-4 py-10 text-fg">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-1 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-6 text-center text-sm text-muted">{footer}</p>
        </div>
      </main>
    </div>
  );
}