import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import StageSelects from "../../components/fares/StageSelects";
import {
  Field,
  ServerError,
  SubmitButton,
  inputClass,
} from "../../components/auth/fields";
import { ErrorBox } from "../../components/shared/states";
import { useCreateFareReport, useRoute, useRoutes } from "../../hooks/queries";
import { kes } from "../../lib/format";
import { validateFareAmount } from "../../lib/validation";

export default function ReportFarePage() {
  const [params] = useSearchParams();
  const [routeId, setRouteId] = useState(params.get("routeId") ?? "");
  const [originId, setOriginId] = useState("");
  const [destId, setDestId] = useState("");
  const [amount, setAmount] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [reported, setReported] = useState<number | null>(null);

  const routes = useRoutes();
  const route = useRoute(routeId || undefined);
  const create = useCreateFareReport();

  const reset = () => {
    setOriginId("");
    setDestId("");
    setAmount("");
    setFormError(null);
    setReported(null);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!routeId) {
      return setFormError("Choose a route.");
    }

    if (!originId || !destId) {
      return setFormError("Choose where you boarded and where you got off.");
    }

    const fareResult = validateFareAmount(amount);

    if ("error" in fareResult) {
      return setFormError(fareResult.error);
    }

    const value = fareResult.value;

    create.mutate(
      {
        routeId,
        originStageId: originId,
        destinationStageId: destId,
        amount: value,
      },
      {
        onSuccess: () => setReported(value),
        onError: (err) => setFormError(err.message),
      },
    );
  };

  if (reported !== null) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto text-brand-500" size={44} />
        <h1 className="mt-3 text-2xl font-extrabold">Thank you!</h1>
        <p className="mt-1 text-muted">
          Your report of {kes(reported)} helps other passengers know what to
          expect.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={reset}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Report another
          </button>
          <Link
            to={`/routes/${routeId}`}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-tint"
          >
            View route
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-3xl font-extrabold tracking-tight">Report a fare</h1>
      <p className="mt-1 text-muted">
        Tell us what you paid. Reports are used to show typical fares to other
        passengers.
      </p>

      {routes.error ? (
        <div className="mt-6">
          <ErrorBox
            message={routes.error.message}
            onRetry={() => routes.refetch()}
          />
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-6 space-y-4 rounded-2xl border border-line bg-card p-6"
        >
          <ServerError message={formError} />

          <Field label="Route">
            <select
              className={inputClass}
              value={routeId}
              disabled={routes.isPending}
              onChange={(e) => {
                setRouteId(e.target.value);
                setOriginId("");
                setDestId("");
              }}
            >
              <option value="">
                {routes.isPending ? "Loading routes…" : "Select a route"}
              </option>
              {routes.data?.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.code ? `${r.code} · ` : ""}
                  {r.name}
                </option>
              ))}
            </select>
          </Field>

          <StageSelects
            stages={route.data?.stages ?? []}
            originId={originId}
            destId={destId}
            onChange={(o, d) => {
              setOriginId(o);
              setDestId(d);
            }}
            disabled={!routeId || route.isPending}
          />
          {route.error && (
            <p className="text-sm text-red-600 dark:text-red-400">
              Couldn't load this route's stages: {route.error.message}
            </p>
          )}

          <Field label="Amount paid (KES)">
            <input
              type="number"
              inputMode="decimal"
              min="0.01"
              max="10000"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 100"
              className={inputClass}
            />
          </Field>

          <SubmitButton loading={create.isPending}>Submit report</SubmitButton>
        </form>
      )}
    </div>
  );
}
