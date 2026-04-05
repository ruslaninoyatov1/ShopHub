import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { api } from "../lib/api";
import { formatDate, formatPrice } from "../lib/format";
import { useAuthStore } from "../store/useAuthStore";
import { useWishlistStore } from "../store/useWishlistStore";

const profileSchema = z.object({
  firstName: z.string({ required_error: "Ism kerak." }).trim().min(2, "Ismni kiriting."),
  lastName: z.string({ required_error: "Familya kerak." }).trim().min(2, "Familyani kiriting."),
  email: z
    .string({ required_error: "Elektron pochta kerak." })
    .trim()
    .min(1, "Elektron pochta kerak.")
    .email("Elektron pochta noto'g'ri."),
  phone: z.string({ required_error: "Telefon raqami kerak." }).trim().min(9, "Telefonni to'g'ri kiriting.")
});

const passwordSchema = z
  .object({
    currentPassword: z.string({ required_error: "Joriy parol kerak." }).min(8, "Joriy parolni kiriting."),
    newPassword: z.string({ required_error: "Yangi parol kerak." }).min(8, "Yangi parol kamida 8 ta belgidan iborat bo'lsin."),
    confirmPassword: z.string({ required_error: "Tasdiqlash kerak." }).min(8, "Tasdiqlashni kiriting.")
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Yangi parollar bir xil bo'lishi kerak.",
    path: ["confirmPassword"]
  });

const addressSchema = z.object({
  region: z.string({ required_error: "Viloyat kerak." }).trim().min(2, "Viloyatni kiriting."),
  district: z.string({ required_error: "Tuman kerak." }).trim().min(2, "Tumanni kiriting."),
  addressLine: z.string({ required_error: "Manzil kerak." }).trim().min(8, "To'liq manzil kiriting."),
  landmark: z.string().trim().optional(),
  postalCode: z.string().trim().optional(),
  isDefault: z.boolean().default(false)
});

function statusTone(status) {
  if (status === "delivered") return "bg-emerald-100 text-emerald-700";
  if (status === "cancelled") return "bg-rose-100 text-rose-700";
  if (status === "pending") return "bg-amber-100 text-amber-700";
  if (status === "processing" || status === "confirmed") return "bg-brand-100 text-brand-700";
  return "bg-slate-100 text-slate-700";
}

function defaultProfileValues(user) {
  return {
    firstName: user?.first_name || "",
    lastName: user?.last_name || "",
    email: user?.email || "",
    phone: user?.phone || ""
  };
}

function defaultAddressValues() {
  return {
    region: "",
    district: "",
    addressLine: "",
    landmark: "",
    postalCode: "",
    isDefault: false
  };
}

function extractApiErrorMessage(error, fallback) {
  const response = error?.response?.data;

  if (error?.response?.status === 401) {
    return "Sessiya tugagan. Qayta kirib, yana urinib ko'ring.";
  }

  if (typeof response === "string") {
    return response;
  }

  if (response?.detail) {
    return response.detail;
  }

  if (response?.message) {
    return response.message;
  }

  if (response?.non_field_errors?.[0]) {
    return response.non_field_errors[0];
  }

  const firstFieldError = Object.values(response || {}).find((value) => Array.isArray(value) && value.length);
  if (firstFieldError) {
    return firstFieldError[0];
  }

  return fallback;
}

export function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const refreshProfile = useAuthStore((state) => state.refreshProfile);
  const setUser = useAuthStore((state) => state.setUser);
  const wishlistCount = useWishlistStore((state) => state.items.length);

  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [addressMessage, setAddressMessage] = useState("");
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);
  const [isAddressSaving, setIsAddressSaving] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: defaultProfileValues(user)
  });

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  });

  const addressForm = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: defaultAddressValues()
  });

  useEffect(() => {
    profileForm.reset(defaultProfileValues(user));
  }, [profileForm, user]);

  useEffect(() => {
    let active = true;

    async function loadProfilePage() {
      setIsPageLoading(true);
      setPageError("");

      try {
        const [profileData, addressResponse, orderResponse] = await Promise.all([
          refreshProfile(),
          api.get("/users/addresses/"),
          api.get("/orders/")
        ]);

        if (!active) {
          return;
        }

        setUser(profileData);
        setAddresses(addressResponse.data);
        setOrders(orderResponse.data.results || orderResponse.data);

        const firstOrder = (orderResponse.data.results || orderResponse.data)[0];
        if (firstOrder) {
          setSelectedOrderId(firstOrder.id);
        }
      } catch (error) {
        if (active) {
          setPageError("Kabinet ma'lumotlarini yuklab bo'lmadi.");
        }
      } finally {
        if (active) {
          setIsPageLoading(false);
        }
      }
    }

    loadProfilePage();
    return () => {
      active = false;
    };
  }, [refreshProfile, setUser]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.id === selectedOrderId) || orders[0] || null,
    [orders, selectedOrderId]
  );

  const totalSpent = useMemo(
    () => orders.reduce((sum, order) => sum + Number(order.final_amount || 0), 0),
    [orders]
  );

  const deliveredCount = useMemo(
    () => orders.filter((order) => order.status === "delivered").length,
    [orders]
  );

  async function handleProfileSubmit(values) {
    setIsProfileSaving(true);
    setProfileMessage("");
    setPageError("");

    try {
      const { data } = await api.patch("/users/me/", {
        first_name: values.firstName,
        last_name: values.lastName,
        email: values.email,
        phone: values.phone
      });

      setUser(data);
      setProfileMessage("Profil ma'lumotlari saqlandi.");
    } catch (error) {
      setPageError(extractApiErrorMessage(error, "Profilni saqlab bo'lmadi."));
    } finally {
      setIsProfileSaving(false);
    }
  }

  async function handlePasswordSubmit(values) {
    setIsPasswordSaving(true);
    setPasswordMessage("");
    setPageError("");

    try {
      await api.post("/users/change-password/", {
        current_password: values.currentPassword,
        new_password: values.newPassword
      });

      passwordForm.reset();
      setPasswordMessage("Parol muvaffaqiyatli yangilandi.");
    } catch (error) {
      setPageError(extractApiErrorMessage(error, "Parolni yangilab bo'lmadi."));
    } finally {
      setIsPasswordSaving(false);
    }
  }

  function startAddressEdit(address = null) {
    setEditingAddressId(address?.id || null);
    addressForm.reset(
      address
        ? {
            region: address.region,
            district: address.district,
            addressLine: address.address_line,
            landmark: address.landmark || "",
            postalCode: address.postal_code || "",
            isDefault: Boolean(address.is_default)
          }
        : defaultAddressValues()
    );
  }

  async function refreshAddressList() {
    const { data } = await api.get("/users/addresses/");
    setAddresses(data);
  }

  async function handleAddressSubmit(values) {
    setIsAddressSaving(true);
    setAddressMessage("");
    setPageError("");

    const payload = {
      region: values.region,
      district: values.district,
      address_line: values.addressLine,
      landmark: values.landmark || "",
      postal_code: values.postalCode || "",
      is_default: values.isDefault
    };

    try {
      if (editingAddressId) {
        await api.patch(`/users/addresses/${editingAddressId}/`, payload);
        setAddressMessage("Manzil yangilandi.");
      } else {
        await api.post("/users/addresses/", payload);
        setAddressMessage("Yangi manzil qo'shildi.");
      }

      await refreshAddressList();
      setEditingAddressId(null);
      addressForm.reset(defaultAddressValues());
    } catch (error) {
      const response = error?.response?.data || {};
      const fieldMap = {
        address_line: "addressLine",
        postal_code: "postalCode",
        is_default: "isDefault"
      };

      Object.entries(response).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          addressForm.setError(fieldMap[key] || key, {
            type: "server",
            message: value[0]
          });
        }
      });

      setPageError(extractApiErrorMessage(error, "Manzilni saqlab bo'lmadi."));
    } finally {
      setIsAddressSaving(false);
    }
  }

  async function handleDeleteAddress(id) {
    const confirmed = window.confirm("Ushbu manzilni o'chirmoqchimisiz?");
    if (!confirmed) {
      return;
    }

    setPageError("");
    try {
      await api.delete(`/users/addresses/${id}/`);
      await refreshAddressList();
      if (editingAddressId === id) {
        setEditingAddressId(null);
        addressForm.reset(defaultAddressValues());
      }
    } catch (error) {
      setPageError("Manzilni o'chirib bo'lmadi.");
    }
  }

  if (isPageLoading) {
    return (
      <div className="container-shell py-20">
        <div className="surface-card rounded-3xl p-10 text-center">
          <p className="page-title">Kabinet yuklanmoqda...</p>
          <p className="mt-3 text-sm text-muted">Profil, manzillar va buyurtmalar tayyorlanmoqda.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Shaxsiy kabinet</p>
          <h1 className="mt-3 page-title">Profil va Buyurtmalarim</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            Bu yerda shaxsiy ma'lumotlar, xavfsizlik sozlamalari, saqlangan manzillar va barcha buyurtmalar bir joyga
            jamlandi.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/wishlist">
            <Button variant="secondary">Sevimlilar ({wishlistCount})</Button>
          </Link>
          <Link to="/catalog">
            <Button>Katalogga qaytish</Button>
          </Link>
        </div>
      </div>

      {pageError ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{pageError}</div>
      ) : null}

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="surface-card p-6">
          <p className="text-sm text-muted">Jami buyurtmalar</p>
          <p className="mt-3 text-3xl font-extrabold text-ink">{orders.length}</p>
        </div>
        <div className="surface-card p-6">
          <p className="text-sm text-muted">Yetkazilgan buyurtmalar</p>
          <p className="mt-3 text-3xl font-extrabold text-ink">{deliveredCount}</p>
        </div>
        <div className="surface-card p-6">
          <p className="text-sm text-muted">Saqlangan manzillar</p>
          <p className="mt-3 text-3xl font-extrabold text-ink">{addresses.length}</p>
        </div>
        <div className="surface-card p-6">
          <p className="text-sm text-muted">Jami xarid summasi</p>
          <p className="mt-3 text-3xl font-extrabold text-ink">{formatPrice(totalSpent)}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-ink">Profil ma'lumotlari</p>
                <p className="mt-2 text-sm text-muted">Ism, familya, email va telefon shu yerdan boshqariladi.</p>
              </div>
              {profileMessage ? <span className="text-sm font-semibold text-emerald-600">{profileMessage}</span> : null}
            </div>

            <form className="mt-6 grid gap-5" onSubmit={profileForm.handleSubmit(handleProfileSubmit)}>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Ism</label>
                  <Input {...profileForm.register("firstName")} />
                  <p className="mt-2 text-xs text-rose-600">{profileForm.formState.errors.firstName?.message}</p>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Familya</label>
                  <Input {...profileForm.register("lastName")} />
                  <p className="mt-2 text-xs text-rose-600">{profileForm.formState.errors.lastName?.message}</p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Elektron pochta</label>
                  <Input {...profileForm.register("email")} />
                  <p className="mt-2 text-xs text-rose-600">{profileForm.formState.errors.email?.message}</p>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Telefon</label>
                  <Input {...profileForm.register("phone")} />
                  <p className="mt-2 text-xs text-rose-600">{profileForm.formState.errors.phone?.message}</p>
                </div>
              </div>

              <Button type="submit" className="w-full sm:w-auto" disabled={isProfileSaving}>
                {isProfileSaving ? "Saqlanmoqda..." : "Profilni saqlash"}
              </Button>
            </form>
          </section>

          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-ink">Xavfsizlik</p>
                <p className="mt-2 text-sm text-muted">Joriy parolni tasdiqlab yangi parol o'rnatish mumkin.</p>
              </div>
              {passwordMessage ? <span className="text-sm font-semibold text-emerald-600">{passwordMessage}</span> : null}
            </div>

            <form className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-ink">Joriy parol</label>
                <Input type="password" {...passwordForm.register("currentPassword")} />
                <p className="mt-2 text-xs text-rose-600">{passwordForm.formState.errors.currentPassword?.message}</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Yangi parol</label>
                <Input type="password" {...passwordForm.register("newPassword")} />
                <p className="mt-2 text-xs text-rose-600">{passwordForm.formState.errors.newPassword?.message}</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Yangi parolni tasdiqlang</label>
                <Input type="password" {...passwordForm.register("confirmPassword")} />
                <p className="mt-2 text-xs text-rose-600">{passwordForm.formState.errors.confirmPassword?.message}</p>
              </div>

              <div className="md:col-span-2">
                <Button type="submit" className="w-full sm:w-auto" disabled={isPasswordSaving}>
                  {isPasswordSaving ? "Yangilanmoqda..." : "Parolni yangilash"}
                </Button>
              </div>
            </form>
          </section>

          <section className="surface-card p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-ink">Manzillar</p>
                <p className="mt-2 text-sm text-muted">Checkout uchun kerakli manzillarni saqlab, asosiy manzilni belgilang.</p>
              </div>
              <div className="flex gap-3">
                {addressMessage ? <span className="text-sm font-semibold text-emerald-600">{addressMessage}</span> : null}
                <Button variant="secondary" onClick={() => startAddressEdit()}>
                  Yangi manzil
                </Button>
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              {addresses.map((address) => (
                <div key={address.id} className="rounded-[24px] border border-border bg-panel p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="text-base font-semibold text-ink">
                          {address.region}, {address.district}
                        </p>
                        {address.is_default ? (
                          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                            Asosiy manzil
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted">{address.address_line}</p>
                      {address.landmark ? <p className="mt-1 text-sm text-muted">Mo'ljal: {address.landmark}</p> : null}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="secondary" onClick={() => startAddressEdit(address)}>
                        Tahrirlash
                      </Button>
                      <Button variant="ghost" onClick={() => handleDeleteAddress(address.id)}>
                        O'chirish
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {!addresses.length ? (
                <div className="rounded-[24px] border border-dashed border-border bg-panel p-6 text-sm text-muted">
                  Hozircha manzil saqlanmagan. Checkoutni tezlashtirish uchun birinchi manzilni qo'shing.
                </div>
              ) : null}
            </div>

            <form className="mt-6 grid gap-5 rounded-[28px] border border-border bg-white p-5" onSubmit={addressForm.handleSubmit(handleAddressSubmit)}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-base font-semibold text-ink">{editingAddressId ? "Manzilni tahrirlash" : "Yangi manzil qo'shish"}</p>
                {editingAddressId ? (
                  <button className="text-sm font-semibold text-muted" type="button" onClick={() => startAddressEdit()}>
                    Bekor qilish
                  </button>
                ) : null}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Viloyat</label>
                  <Input {...addressForm.register("region")} />
                  <p className="mt-2 text-xs text-rose-600">{addressForm.formState.errors.region?.message}</p>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Tuman</label>
                  <Input {...addressForm.register("district")} />
                  <p className="mt-2 text-xs text-rose-600">{addressForm.formState.errors.district?.message}</p>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-ink">To'liq manzil</label>
                <Input {...addressForm.register("addressLine")} />
                <p className="mt-2 text-xs text-rose-600">{addressForm.formState.errors.addressLine?.message}</p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Mo'ljal</label>
                  <Input {...addressForm.register("landmark")} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Pochta indeksi</label>
                  <Input {...addressForm.register("postalCode")} />
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-ink">
                <input type="checkbox" className="h-4 w-4 rounded border-border" {...addressForm.register("isDefault")} />
                Asosiy manzil sifatida belgilash
              </label>

              <Button type="submit" className="w-full sm:w-auto" disabled={isAddressSaving}>
                {isAddressSaving ? "Saqlanmoqda..." : editingAddressId ? "Manzilni yangilash" : "Manzilni qo'shish"}
              </Button>
            </form>
          </section>
        </div>

        <aside className="space-y-8">
          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-ink">Buyurtmalarim</p>
                <p className="mt-2 text-sm text-muted">So'nggi buyurtmalar, status va tarkib shu yerda ko'rinadi.</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{orders.length} ta</span>
            </div>

            <div className="mt-6 space-y-3">
              {orders.map((order) => (
                <button
                  key={order.id}
                  className={`w-full rounded-[24px] border p-4 text-left transition ${
                    selectedOrder?.id === order.id ? "border-brand-200 bg-brand-50" : "border-border bg-white"
                  }`}
                  onClick={() => setSelectedOrderId(order.id)}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">#{order.order_number}</p>
                      <p className="mt-1 text-xs text-muted">{formatDate(order.created_at)}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone(order.status)}`}>
                      {order.status_display}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="text-muted">{order.item_count} ta mahsulot</span>
                    <span className="font-semibold text-ink">{formatPrice(order.final_amount)}</span>
                  </div>
                </button>
              ))}

              {!orders.length ? (
                <div className="rounded-[24px] border border-dashed border-border bg-panel p-6 text-sm text-muted">
                  Hozircha buyurtma mavjud emas. Savatga mahsulot qo'shib, checkout orqali birinchi buyurtmangizni yarating.
                </div>
              ) : null}
            </div>
          </section>

          <section className="surface-card p-6">
            <p className="text-lg font-semibold text-ink">Buyurtma tafsiloti</p>

            {selectedOrder ? (
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xl font-bold text-ink">#{selectedOrder.order_number}</p>
                    <p className="mt-1 text-sm text-muted">{formatDate(selectedOrder.created_at)}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone(selectedOrder.status)}`}>
                    {selectedOrder.status_display}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 rounded-[24px] bg-panel p-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">To'lov</span>
                    <span className="font-semibold text-ink">
                      {selectedOrder.payment_status_display} / {selectedOrder.payment_method_display}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Yetkazish manzili</span>
                    <span className="text-right font-semibold text-ink">
                      {selectedOrder.region}, {selectedOrder.district}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Manzil</span>
                    <span className="text-right font-semibold text-ink">{selectedOrder.address_line}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="rounded-[22px] border border-border bg-white p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-ink">{item.product_name}</p>
                          <p className="mt-1 text-sm text-muted">
                            {item.quantity} ta x {formatPrice(item.product_price)}
                          </p>
                          {item.variant_snapshot?.name ? (
                            <p className="mt-1 text-xs text-muted">
                              {item.variant_snapshot.name}: {item.variant_snapshot.value}
                            </p>
                          ) : null}
                        </div>
                        <p className="font-semibold text-ink">{formatPrice(item.subtotal)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-3 rounded-[24px] border border-border bg-white p-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Mahsulotlar</span>
                    <span className="font-semibold text-ink">{formatPrice(selectedOrder.total_amount)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Yetkazib berish</span>
                    <span className="font-semibold text-ink">{formatPrice(selectedOrder.shipping_amount)}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-border pt-3">
                    <span className="font-semibold text-ink">Yakuniy summa</span>
                    <span className="font-bold text-ink">{formatPrice(selectedOrder.final_amount)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-[24px] border border-dashed border-border bg-panel p-6 text-sm text-muted">
                Buyurtma tanlanganda batafsil ma'lumot shu yerda ko'rsatiladi.
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
