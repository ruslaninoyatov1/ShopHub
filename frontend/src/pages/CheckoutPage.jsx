import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { api } from "../lib/api";
import { formatPrice } from "../lib/format";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

const checkoutSchema = z.object({
  fullName: z.string({ required_error: "To'liq ism kerak." }).trim().min(3, "To'liq ismni kiriting."),
  phone: z.string({ required_error: "Telefon raqami kerak." }).trim().min(9, "Telefon raqamni to'g'ri kiriting."),
  email: z
    .string({ required_error: "Elektron pochta kerak." })
    .trim()
    .min(1, "Elektron pochta kerak.")
    .email("Elektron pochta noto'g'ri."),
  region: z.string({ required_error: "Viloyat kerak." }).trim().min(2, "Viloyatni kiriting."),
  district: z.string({ required_error: "Tuman kerak." }).trim().min(2, "Tumanni kiriting."),
  address: z.string({ required_error: "Manzil kerak." }).trim().min(8, "To'liq manzil kiriting."),
  note: z.string().trim().optional(),
  paymentMethod: z.enum(["cash", "click", "payme", "card"])
});

function createDefaultValues(user) {
  return {
    fullName: user?.full_name || `${user?.first_name || ""} ${user?.last_name || ""}`.trim(),
    phone: user?.phone || "",
    email: user?.email || "",
    region: "",
    district: "",
    address: "",
    note: "",
    paymentMethod: "cash"
  };
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const shipping = useCartStore((state) => state.shipping);
  const total = useCartStore((state) => state.total);
  const hydrateCart = useCartStore((state) => state.hydrateCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pageError, setPageError] = useState("");

  const defaultValues = useMemo(() => createDefaultValues(user), [user]);

  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues
  });

  useEffect(() => {
    form.reset(createDefaultValues(user));
  }, [form, user]);

  useEffect(() => {
    let active = true;

    async function loadCheckout() {
      setIsLoading(true);
      setPageError("");

      try {
        const [{ data: addressData }] = await Promise.all([api.get("/users/addresses/"), hydrateCart()]);
        if (!active) {
          return;
        }

        setAddresses(addressData);

        const defaultAddress = addressData.find((item) => item.is_default) || addressData[0];
        if (defaultAddress) {
          form.reset({
            ...createDefaultValues(user),
            region: defaultAddress.region,
            district: defaultAddress.district,
            address: defaultAddress.address_line
          });
        }
      } catch (error) {
        if (active) {
          setPageError("Checkout ma'lumotlarini yuklab bo'lmadi.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadCheckout();
    return () => {
      active = false;
    };
  }, [form, hydrateCart, user]);

  function applyAddress(address) {
    form.setValue("region", address.region, { shouldValidate: true });
    form.setValue("district", address.district, { shouldValidate: true });
    form.setValue("address", address.address_line, { shouldValidate: true });
  }

  async function onSubmit(values) {
    setIsSubmitting(true);
    setPageError("");

    try {
      const { data } = await api.post("/orders/create/", {
        full_name: values.fullName,
        phone: values.phone,
        email: values.email,
        region: values.region,
        district: values.district,
        address_line: values.address,
        note: values.note || "",
        payment_method: values.paymentMethod
      });

      clearCart();
      navigate(`/order-success?order=${data.id}`, {
        replace: true,
        state: { order: data }
      });
    } catch (error) {
      const response = error?.response?.data;
      if (typeof response === "string") {
        setPageError(response);
      } else if (response?.non_field_errors?.[0]) {
        setPageError(response.non_field_errors[0]);
      } else if (response?.detail) {
        setPageError(response.detail);
      } else {
        setPageError("Buyurtma yaratib bo'lmadi. Ma'lumotlarni tekshirib qayta urinib ko'ring.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!items.length && !isLoading) {
    return (
      <div className="container-shell py-20">
        <div className="surface-card rounded-3xl p-10 text-center">
          <p className="page-title">Checkout uchun savatda mahsulot bo'lishi kerak</p>
          <p className="mt-3 text-muted">Avval savatga mahsulot qo'shing, keyin buyurtmani rasmiylashtirish mumkin.</p>
          <Link
            to="/catalog"
            className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lift"
          >
            Katalogga o'tish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section>
          <h1 className="page-title">Buyurtmani rasmiylashtirish</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Profil va manzil ma'lumotlaringiz asosida buyurtma yaratiladi. Real order backendda yoziladi va kabinetdagi
            <span className="font-semibold text-ink"> Buyurtmalarim</span> bo'limida ko'rinadi.
          </p>

          {pageError ? (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{pageError}</div>
          ) : null}

          {addresses.length ? (
            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Saqlangan manzillar</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {addresses.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    className={`rounded-[24px] border p-4 text-left transition ${
                      address.is_default ? "border-brand-200 bg-brand-50" : "border-border bg-white"
                    }`}
                    onClick={() => applyAddress(address)}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-ink">
                        {address.region}, {address.district}
                      </p>
                      {address.is_default ? (
                        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                          Asosiy
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">{address.address_line}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <form className="mt-8 grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">To'liq ism</label>
                <Input {...form.register("fullName")} />
                <p className="mt-2 text-xs text-rose-600">{form.formState.errors.fullName?.message}</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Telefon</label>
                <Input {...form.register("phone")} />
                <p className="mt-2 text-xs text-rose-600">{form.formState.errors.phone?.message}</p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Elektron pochta</label>
                <Input {...form.register("email")} />
                <p className="mt-2 text-xs text-rose-600">{form.formState.errors.email?.message}</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">To'lov usuli</label>
                <select
                  className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm outline-none transition focus:border-brand-600"
                  {...form.register("paymentMethod")}
                >
                  <option value="cash">Yetkazib berganda to'lash</option>
                  <option value="click">Click</option>
                  <option value="payme">Payme</option>
                  <option value="card">Karta</option>
                </select>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Viloyat</label>
                <Input {...form.register("region")} />
                <p className="mt-2 text-xs text-rose-600">{form.formState.errors.region?.message}</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Tuman</label>
                <Input {...form.register("district")} />
                <p className="mt-2 text-xs text-rose-600">{form.formState.errors.district?.message}</p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink">Manzil</label>
              <Input {...form.register("address")} />
              <p className="mt-2 text-xs text-rose-600">{form.formState.errors.address?.message}</p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink">Qo'shimcha izoh</label>
              <textarea
                className="min-h-28 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-600"
                placeholder="Masalan, qo'ng'iroq qilib keling."
                {...form.register("note")}
              />
            </div>

            <Button type="submit" className="mt-2 w-full sm:w-auto" disabled={isSubmitting || isLoading || !items.length}>
              {isSubmitting ? "Yuborilmoqda..." : "Buyurtmani joylash"}
            </Button>
          </form>
        </section>

        <aside className="surface-card h-fit rounded-3xl p-6">
          <p className="text-lg font-semibold text-ink">Buyurtma hisoboti</p>
          <div className="mt-5 space-y-4 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3">
                <span className="text-muted">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-semibold text-ink">{formatPrice(item.lineTotal)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-border pt-4">
              <span className="text-muted">Mahsulotlar jami</span>
              <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Yetkazib berish</span>
              <span className="font-semibold text-ink">{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-4">
              <span className="font-semibold text-ink">Yakuniy summa</span>
              <span className="text-lg font-bold text-ink">{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
