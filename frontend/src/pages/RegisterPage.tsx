import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthLayout from "../components/auth/AuthLayout";
import {
  Field,
  PasswordField,
  ServerError,
  SubmitButton,
  inputClass,
} from "../components/auth/fields";
import { useAuth } from "../context/AuthContext";
import { homeFor } from "../lib/roles";
import { isKenyanPhone, normalizeKenyanPhone } from "../lib/phone";

const schema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name"),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || isKenyanPhone(v),
        "Use a Kenyan number, e.g. 0712 345 678",
      ),
    password: z.string().min(8, "Use at least 8 characters"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });
type Values = z.infer<typeof schema>;

export default function RegisterPage() {
  const { user, register: registerUser } = useAuth();
  const navigate = useNavigate();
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
      const u = await registerUser({
        fullName: v.fullName,
        email: v.email,
        phone: v.phone ? normalizeKenyanPhone(v.phone) : undefined,
        password: v.password,
      });
      navigate(homeFor(u.role), { replace: true });
    } catch (e) {
      setServerError(
        e instanceof Error
          ? e.message
          : "Registration failed. Please try again.",
      );
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Passenger accounts are free. SACCO accounts are set up by an administrator."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-link hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <ServerError message={serverError} />
        <Field label="Full name" error={errors.fullName?.message}>
          <input
            autoComplete="name"
            className={inputClass}
            {...register("fullName")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            className={inputClass}
            {...register("email")}
          />
        </Field>
        <Field
          label="Phone (optional)"
          error={errors.phone?.message}
          hint="e.g. 0712 345 678"
        >
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={inputClass}
            {...register("phone")}
          />
        </Field>
        <PasswordField
          label="Password"
          autoComplete="new-password"
          error={errors.password?.message}
          registration={register("password")}
        />
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          error={errors.confirm?.message}
          registration={register("confirm")}
        />
        <SubmitButton loading={isSubmitting}>Create account</SubmitButton>
      </form>
    </AuthLayout>
  );
}
