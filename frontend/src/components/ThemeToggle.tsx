import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const tones = {
  overlay: "border-white/30 text-white hover:bg-white/10", // on photos / dark panels
  surface: "border-line text-fg hover:bg-tint", // on normal page backgrounds
};

export default function ThemeToggle({ tone = "overlay", className = "" }: { tone?: keyof typeof tones; className?: string }) {
  // index.html sets the initial class before first paint, so read it from there
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable: theme just won't persist */
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border ${tones[tone]} ${className}`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}