import { useMemo } from "react";
import type { Stage } from "../../types/api.ts";
import { Field, inputClass } from "../auth/fields";

/** Origin + destination dropdowns for one route. Destination can't equal origin. */
export default function StageSelects({
  stages,
  originId,
  destId,
  onChange,
  disabled,
}: {
  stages: Stage[];
  originId: string;
  destId: string;
  onChange: (originId: string, destId: string) => void;
  disabled?: boolean;
}) {
  const sorted = useMemo(() => [...stages].sort((a, b) => a.sequence - b.sequence), [stages]);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="From">
        <select
          className={inputClass}
          value={originId}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value, e.target.value === destId ? "" : destId)}
        >
          <option value="">Select origin stage</option>
          {sorted.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </Field>
      <Field label="To">
        <select className={inputClass} value={destId} disabled={disabled || !originId} onChange={(e) => onChange(originId, e.target.value)}>
          <option value="">Select destination stage</option>
          {sorted.filter((s) => s.id !== originId).map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </Field>
    </div>
  );
}