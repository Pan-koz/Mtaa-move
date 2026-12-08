import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthLayout from "../components/auth/AuthLayout";
import { Field, PasswordField, ServerError, SubmitButton, inputClass } from "../components/auth/fields";
import { useAuth } from "../context/AuthContext";
import { homeFor } from "../lib/roles";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});
type Values = z.infer<typeof schema>;

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from;
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  if (user) return <Navigate to={homeFor(user.role)} replace />;

  const onSubmit = async (v: Values) => {
    setServerError(null);
    try {
      const u = await login(v.email, v.password);
      navigate(from ?? homeFor(u.role), { replace: true });
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Login failed. Please try again.");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in as a passenger, SACCO admin or system admin."
      footer={
        <>
          New here? <Link to="/register" className="font-semibold text-link hover:underline">Create a passenger account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <ServerError message={serverError} />
        <Field label="Email" error={errors.email?.message}>
          <input type="email" autoComplete="email" className={inputClass} {...register("email")} />
        </Field>
        <PasswordField label="Password" autoComplete="current-password" error={errors.password?.message} registration={register("password")} />
        <SubmitButton loading={isSubmitting}>Log in</SubmitButton>
      </form>
    </AuthLayout>
  );
}