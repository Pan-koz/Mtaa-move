import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import {
  Field,
  ServerError,
  SubmitButton,
  inputClass,
} from "../../components/auth/fields";
import { useCreateComplaint, useRoutes, useSaccos } from "../../hooks/queries";
import { COMPLAINT_TYPES } from "../../lib/labels";
import type { ComplaintType } from "../../types/api";
import {
  COMPLAINT_MAX,
  validateComplaintDescription,
} from "../../lib/validation";

export default function FileComplaintPage() {
  const [type, setType] = useState<ComplaintType | "">("");
  const [saccoId, setSaccoId] = useState("");
  const [routeId, setRouteId] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const saccos = useSaccos();
  const routes = useRoutes();
  const create = useCreateComplaint();

  const reset = () => {
    setType("");
    setSaccoId("");
    setRouteId("");
    setDescription("");
    setFormError(null);
    setDone(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!type) {
      return setFormError("Choose what the complaint is about.");
    }

    const complaintResult = validateComplaintDescription(description);

    if ("error" in complaintResult) {
      return setFormError(complaintResult.error);
    }

    create.mutate(
      {
        type,
        description: complaintResult.value,
        saccoId: saccoId || undefined,
        routeId: routeId || undefined,
      },
      {
        onSuccess: () => setDone(true),
        onError: (err) => setFormError(err.message),
      },
    );
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto text-brand-500" size={44} />
        <h1 className="mt-3 text-2xl font-extrabold">Complaint submitted</h1>
        <p className="mt-1 text-muted">
          It has been sent for review. You can follow its status under My
          complaints.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/passenger/complaints"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            My complaints
          </Link>
          <button
            onClick={reset}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-tint"
          >
            File another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-3xl font-extrabold tracking-tight">
        File a complaint
      </h1>
      <p className="mt-1 text-muted">
        Report overcharging, misconduct or a safety issue. Add the SACCO and
        route if you know them.
      </p>

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-6 space-y-4 rounded-2xl border border-line bg-card p-6"
      >
        <ServerError message={formError} />

        <Field label="What is it about?">
          <select
            className={inputClass}
            value={type}
            onChange={(e) => setType(e.target.value as ComplaintType | "")}
          >
            <option value="">Select a type</option>
            {COMPLAINT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="SACCO (optional)"
          hint={
            saccos.error
              ? "Couldn't load SACCOs, you can still submit."
              : undefined
          }
        >
          <select
            className={inputClass}
            value={saccoId}
            disabled={saccos.isPending}
            onChange={(e) => setSaccoId(e.target.value)}
          >
            <option value="">
              {saccos.isPending ? "Loading…" : "Not sure / not applicable"}
            </option>
            {saccos.data?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Route (optional)"
          hint={
            routes.error
              ? "Couldn't load routes, you can still submit."
              : undefined
          }
        >
          <select
            className={inputClass}
            value={routeId}
            disabled={routes.isPending}
            onChange={(e) => setRouteId(e.target.value)}
          >
            <option value="">
              {routes.isPending ? "Loading…" : "Not sure / not applicable"}
            </option>
            {routes.data?.map((r) => (
              <option key={r.id} value={r.id}>
                {r.code ? `${r.code} · ` : ""}
                {r.name}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="What happened?"
          hint="Include the date, time, stage and vehicle plate if you remember them."
        >
          <textarea
            rows={5}
            maxLength={COMPLAINT_MAX}
            className={inputClass}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what happened..."
          />
          <p className="text-xs text-muted text-right">
            {description.length}/{COMPLAINT_MAX} characters
          </p>
        </Field>

        <SubmitButton loading={create.isPending}>Submit complaint</SubmitButton>
      </form>
    </div>
  );
}
