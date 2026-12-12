import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import Modal from "../../components/shared/Modal";
import PageHeader from "../../components/shared/PageHeader";
import { Empty, ErrorBox, Loading } from "../../components/shared/states";
import { Field, PasswordField, ServerError, SubmitButton, inputClass } from "../../components/auth/fields";
import { useCreateSacco, useCreateUser, useAdminSaccos, useUpdateSacco } from "../../hooks/queries";
import { isKenyanPhone, normalizeKenyanPhone } from "../../lib/phone";
import type { Sacco } from "../../types/api";

const EMAIL = /^\S+@\S+\.\S+$/;
const orUndef = (v: string) => (v.trim() ? v.trim() : undefined); // empty strings would collide with unique columns

function SaccoForm({ sacco, onDone }: { sacco?: Sacco; onDone: () => void }) {
  const create = useCreateSacco();
  const update = useUpdateSacco();
  const [name, setName] = useState(sacco?.name ?? "");
  const [reg, setReg] = useState(sacco?.registrationNumber ?? "");
  const [phone, setPhone] = useState(sacco?.phone ?? "");
  const [email, setEmail] = useState(sacco?.email ?? "");
  const [address, setAddress] = useState(sacco?.address ?? "");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Enter the SACCO's name.");
    if (email.trim() && !EMAIL.test(email.trim())) return setError("Enter a valid email address.");

    const handlers = { onSuccess: onDone, onError: (err: Error) => setError(err.message) };
    const input = { name: name.trim(), registrationNumber: orUndef(reg), phone: orUndef(phone), email: orUndef(email), address: orUndef(address) };
    if (sacco) update.mutate({ id: sacco.id, input }, handlers);
    else create.mutate(input, handlers);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <ServerError message={error} />
      <Field label="Name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoFocus /></Field>
      <Field label="Registration number (optional)"><input className={inputClass} value={reg} onChange={(e) => setReg(e.target.value)} /></Field>
      <Field label="Phone (optional)"><input type="tel" className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
      <Field label="Email (optional)"><input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
      <Field label="Address (optional)"><input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} /></Field>
      <SubmitButton loading={create.isPending || update.isPending}>{sacco ? "Save changes" : "Add SACCO"}</SubmitButton>
    </form>
  );
}

function AdminAccountForm({ sacco, onDone }: { sacco: Sacco; onDone: (email: string) => void }) {
  const create = useCreateUser();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) return setError("Enter the admin's full name.");
    if (!EMAIL.test(email.trim())) return setError("Enter a valid email address.");
    if (phone.trim() && !isKenyanPhone(phone)) return setError("Use a Kenyan phone number, e.g. 0712 345 678.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");

    create.mutate(
      {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() ? normalizeKenyanPhone(phone) : undefined,
        password,
        role: "SACCO_ADMIN",
        saccoId: sacco.id,
      },
      { onSuccess: () => onDone(email.trim()), onError: (err) => setError(err.message) },
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-sm text-muted">Creates a login for someone who manages <strong className="text-fg">{sacco.name}</strong>. Share the password with them securely.</p>
      <ServerError message={error} />
      <Field label="Full name"><input className={inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} autoFocus /></Field>
      <Field label="Email"><input type="email" autoComplete="off" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
      <Field label="Phone (optional)"><input type="tel" className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
      <PasswordField label="Temporary password" autoComplete="new-password" value={password} onChange={setPassword} />
      <SubmitButton loading={create.isPending}>Create admin account</SubmitButton>
    </form>
  );
}

export default function AdminSaccosPage() {
  const saccos = useAdminSaccos();
  const [editing, setEditing] = useState<Sacco | "new" | null>(null);
  const [adminFor, setAdminFor] = useState<Sacco | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        title="SACCOs"
        subtitle="Register SACCOs and create accounts for their admins."
        action={
          <button onClick={() => setEditing("new")} className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            <Plus size={16} /> Add SACCO
          </button>
        }
      />

      {notice && <p role="status" className="mt-4 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800 dark:border-green-500/40 dark:bg-green-500/10 dark:text-green-300">{notice}</p>}

      <div className="mt-6">
        {saccos.isPending ? (
          <Loading label="Loading SACCOs" />
        ) : saccos.error ? (
          <ErrorBox message={saccos.error.message} onRetry={() => saccos.refetch()} />
        ) : saccos.data.length === 0 ? (
          <Empty title="No SACCOs yet" body="Add the first SACCO to get started." />
        ) : (
          <ul className="space-y-3">
            {saccos.data.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{s.name}</p>
                  <p className="mt-1 truncate text-sm text-muted">
                    {[s.registrationNumber && `Reg. ${s.registrationNumber}`, s.phone, s.email, s.address].filter(Boolean).join(" · ") || "No contact details"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setNotice(null); setAdminFor(s); }} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Add admin</button>
                  <button onClick={() => setEditing(s)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:bg-tint">Edit</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "Add SACCO" : "Edit SACCO"} onClose={() => setEditing(null)}>
          <SaccoForm sacco={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </Modal>
      )}
      {adminFor && (
        <Modal title="Add SACCO admin" onClose={() => setAdminFor(null)}>
          <AdminAccountForm sacco={adminFor} onDone={(email) => { setAdminFor(null); setNotice(`Admin account created. ${email} can now log in.`); }} />
        </Modal>
      )}
    </>
  );
}
