import { useState, type ChangeEvent, type ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

export const inputClass =
  "w-full rounded-lg border border-line bg-card px-3 py-2.5 text-fg placeholder:text-muted/60 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30";

export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <div className="mt-1">{children}</div>
      {error ? (
        <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs font-normal text-muted">{hint}</p>
      ) : null}
    </label>
  );
}

export function PasswordField({
  label,
  error,
  registration,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  error?: string;
  /** Use with react-hook-form: registration={register("password")} */
  registration?: UseFormRegisterReturn;
  /** Or use as a controlled input: value + onChange */
  value?: string;
  onChange?: (value: string) => void;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  const bound = onChange ? { value: value ?? "", onChange: (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value) } : {};
  return (
    <Field label={label} error={error}>
      <div className="relative">
        <input type={show ? "text" : "password"} autoComplete={autoComplete} className={`${inputClass} pr-11`} {...registration} {...bound} />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted hover:text-fg"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </Field>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-lg bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}

export function ServerError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
      {message}
    </p>
  );
}