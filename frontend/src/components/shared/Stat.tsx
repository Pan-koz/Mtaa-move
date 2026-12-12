import { Link } from "react-router-dom";

export default function Stat({ label, value, to }: { label: string; value: number | string; to?: string }) {
  const body = (
    <>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-link">{value}</p>
    </>
  );
  const cls = "rounded-2xl border border-line bg-card p-5";
  return to ? <Link to={to} className={`${cls} hover:border-brand-500`}>{body}</Link> : <div className={cls}>{body}</div>;
}
