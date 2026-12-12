import type { FareReport } from "../types/api";

const kesFmt = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

/** Prisma Decimal arrives as a string in JSON, so accept both. */
export const kes = (v: string | number) => kesFmt.format(Number(v));

export function fareStats(
  reports: FareReport[],
  originId: string,
  destId: string,
) {
  const amounts = reports
    .filter(
      (r) => r.originStageId === originId && r.destinationStageId === destId,
    )
    .map((r) => Number(r.amount))
    .filter((n) => !Number.isNaN(n));
  if (amounts.length === 0) return null;
  const sum = amounts.reduce((a, b) => a + b, 0);
  return {
    avg: sum / amounts.length,
    min: Math.min(...amounts),
    max: Math.max(...amounts),
    count: amounts.length,
  };
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
