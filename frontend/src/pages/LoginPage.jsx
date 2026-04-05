import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuthStore } from "../store/useAuthStore";

const loginSchema = z.object({
  email: z
    .string({ required_error: "Elektron pochta kerak." })
    .trim()
    .min(1, "Elektron pochta kerak.")
    .email("Elektron pochta noto'g'ri."),
  password: z
    .string({ required_error: "Parol kerak." })
    .min(8, "Parol kamida 8 belgidan iborat bo'lishi kerak.")
});

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const [formError, setFormError] = useState("");

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function onSubmit(values) {
    setFormError("");

    try {
      await login(values);
      navigate(location.state?.next || "/");
    } catch (error) {
      const apiMessage =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Kirish amalga oshmadi. Email yoki parolni tekshirib qayta urinib ko'ring.";
      setFormError(apiMessage);
    }
  }

  return (
    <div className="container-shell py-16">
      <div className="mx-auto max-w-lg rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <p className="eyebrow">Kirish</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Akkauntga kirish</h1>
        <p className="mt-3 text-sm leading-7 text-muted">Ro'yxatdan o'tgan foydalanuvchi savat va checkout funksiyalaridan shu yer orqali foydalanadi.</p>

        {location.state?.message ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {location.state.message}
          </div>
        ) : null}

        {formError ? (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {formError}
          </div>
        ) : null}

        <form className="mt-8 space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">Elektron pochta</label>
            <Input {...form.register("email")} />
            <p className="mt-2 text-xs text-rose-600">{form.formState.errors.email?.message}</p>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">Parol</label>
            <Input type="password" {...form.register("password")} />
            <p className="mt-2 text-xs text-rose-600">{form.formState.errors.password?.message}</p>
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Kutilmoqda..." : "Kirish"}
          </Button>
        </form>

        <p className="mt-5 text-sm text-muted">
          Akkauntingiz yo'qmi?{" "}
          <Link to="/register" className="font-semibold text-brand-600">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </div>
    </div>
  );
}
