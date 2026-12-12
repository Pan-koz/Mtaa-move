import { useMemo, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import Modal from "../../components/shared/Modal";
import PageHeader from "../../components/shared/PageHeader";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { Field, ServerError, SubmitButton, inputClass } from "../../components/auth/fields";
import { useAddStage, useCreateRoute, useRoute, useRoutes, useUpdateRoute } from "../../hooks/queries";
import type { Route } from "../../types/api";

const orUndef = (v: string) => (v.trim() ? v.trim() : undefined); // empty strings would collide with the unique code

function RouteForm({ route, onDone }: { route?: Route; onDone: () => void }) {
  const create = useCreateRoute();
  const update = useUpdateRoute();
  const [name, setName] = useState(route?.name ?? "");
  const [code, setCode] = useState(route?.code ?? "");
  const [description, setDescription] = useState(route?.description ?? "");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Enter the route's name, e.g. Nairobi – Thika.");
    const handlers = { onSuccess: onDone, onError: (err: Error) => setError(err.message) };
    const input = { name: name.trim(), code: orUndef(code), description: orUndef(description) };
    if (route) update.mutate({ id: route.id, input }, handlers);
    else create.mutate(input, handlers);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <ServerError message={error} />
      <Field label="Route name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nairobi – Thika" autoFocus /></Field>
      <Field label="Route code (optional)" hint="Must be unique, e.g. 237"><input className={inputClass} value={code} onChange={(e) => setCode(e.target.value)} /></Field>
      <Field label="Description (optional)"><textarea rows={3} className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} /></Field>
      <SubmitButton loading={create.isPending || update.isPending}>{route ? "Save changes" : "Add route"}</SubmitButton>
    </form>
  );
}

function StagesPanel({ routeId }: { routeId: string }) {
  const route = useRoute(routeId);
  const add = useAddStage();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [sequence, setSequence] = useState("");
  const [error, setError] = useState<string | null>(null);

  const stages = useMemo(() => [...(route.data?.stages ?? [])].sort((a, b) => a.sequence - b.sequence), [route.data]);
  const nextSequence = (stages.at(-1)?.sequence ?? 0) + 1;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) return setError("Enter the stage name.");
    const seq = sequence.trim() ? Number(sequence) : nextSequence;
    if (!Number.isInteger(seq) || seq < 1) return setError("Position must be a whole number, 1 or higher.");

    add.mutate(
      { routeId, input: { name: name.trim(), sequence: seq, description: orUndef(description) } },
      { onSuccess: () => { setName(""); setDescription(""); setSequence(""); }, onError: (err) => setError(err.message) },
    );
  };

  return (
    <div>
      {route.isPending ? (
        <Loading label="Loading stages" />
      ) : route.error ? (
        <ErrorBox message={route.error.message} onRetry={() => route.refetch()} />
      ) : stages.length === 0 ? (
        <p className="text-sm text-muted">No stages yet. Add the first one below.</p>
      ) : (
        <ol className="space-y-2">
          {stages.map((s) => (
            <li key={s.id} className="flex items-center gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">{s.sequence}</span>
              <span className="font-medium">{s.name}</span>
              {s.description && <span className="truncate text-muted">{s.description}</span>}
            </li>
          ))}
        </ol>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-3 border-t border-line pt-4">
        <p className="text-sm font-semibold">Add a stage</p>
        <ServerError message={error} />
        <Field label="Stage name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Githurai 45" /></Field>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-1">
            <Field label="Position"><input type="number" min="1" className={inputClass} value={sequence} onChange={(e) => setSequence(e.target.value)} placeholder={String(nextSequence)} /></Field>
          </div>
          <div className="col-span-2">
            <Field label="Note (optional)"><input className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} /></Field>
          </div>
        </div>
        <SubmitButton loading={add.isPending}>Add stage</SubmitButton>
      </form>
    </div>
  );
}

export default function AdminRoutesPage() {
  const routes = useRoutes();
  const [editing, setEditing] = useState<Route | "new" | null>(null);
  const [stagesFor, setStagesFor] = useState<Route | null>(null);

  return (
    <>
      <PageHeader
        title="Routes"
        subtitle="Manage routes and the stages along each one."
        action={
          <button onClick={() => setEditing("new")} className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            <Plus size={16} /> Add route
          </button>
        }
      />

      <div className="mt-6">
        {routes.isPending ? (
          <Loading label="Loading routes" />
        ) : routes.error ? (
          <ErrorBox message={routes.error.message} onRetry={() => routes.refetch()} />
        ) : routes.data.length === 0 ? (
          <Empty title="No routes yet" body="Add a route, then add its stages in order." />
        ) : (
          <ul className="space-y-3">
            {routes.data.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {r.code && <span className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-semibold text-link">{r.code}</span>}
                    <p className="truncate font-semibold">{r.name}</p>
                  </div>
                  {r.description && <p className="mt-1 truncate text-sm text-muted">{r.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setStagesFor(r)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Stages</button>
                  <button onClick={() => setEditing(r)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Edit</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "Add route" : "Edit route"} onClose={() => setEditing(null)}>
          <RouteForm route={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </Modal>
      )}
      {stagesFor && (
        <Modal title={`Stages: ${stagesFor.name}`} onClose={() => setStagesFor(null)}>
          <StagesPanel routeId={stagesFor.id} />
        </Modal>
      )}
    </>
  );
}
