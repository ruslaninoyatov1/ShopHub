import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuthStore } from "../store/useAuthStore";

const registerSchema = z.object({
  firstName: z
    .string({ required_error: "Ism kerak." })
    .trim()
    .min(2, "Ism kerak."),
  lastName: z
    .string({ required_error: "Familya kerak." })
    .trim()
    .min(2, "Familya kerak."),
  email: z
    .string({ required_error: "Elektron pochta kerak." })
    .trim()
    .min(1, "Elektron pochta kerak.")
    .email("Elektron pochta noto'g'ri."),
  password: z
    .string({ required_error: "Parol kerak." })
    .min(8, "Parol kamida 8 belgidan iborat bo'lishi kerak.")
});

export function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const registerUser = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const [formError, setFormError] = useState("");

  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: ""
    }
  });

  async function onSubmit(values) {
    setFormError("");

    try {
      await registerUser(values);
      navigate(location.state?.next || "/");
    } catch (error) {
      const responseErrors = error?.response?.data;
      if (responseErrors && typeof responseErrors === "object") {
        const firstMessage = Object.values(responseErrors).flat().find(Boolean);
        setFormError(firstMessage || "Ro'yxatdan o'tishda xatolik yuz berdi.");
        return;
      }

      setFormError("Ro'yxatdan o'tishda xatolik yuz berdi. Qayta urinib ko'ring.");
    }
  }

  return (
    <div className="container-shell py-16">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <p className="eyebrow">Yangi akkaunt</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">ShopHub bilan boshlang</h1>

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

        <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={form.handleSubmit(onSubmit)}>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">Ism</label>
            <Input {...form.register("firstName")} />
            <p className="mt-2 text-xs text-rose-600">{form.formState.errors.firstName?.message}</p>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">Familya</label>
            <Input {...form.register("lastName")} />
            <p className="mt-2 text-xs text-rose-600">{form.formState.errors.lastName?.message}</p>
          </div>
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
          <div className="md:col-span-2">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Kutilmoqda..." : "Akkaunt yaratish"}
            </Button>
          </div>
        </form>

        <p className="mt-5 text-sm text-muted">
          Avval ro'yxatdan o'tganmisiz?{" "}
          <Link to="/login" className="font-semibold text-brand-600">
            Tizimga kiring
          </Link>
        </p>
      </div>
    </div>
  );
}
