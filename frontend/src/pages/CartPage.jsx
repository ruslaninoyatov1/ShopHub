import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "../components/ui/Button";
import { formatPrice } from "../lib/format";
import { useCartStore } from "../store/useCartStore";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const shipping = useCartStore((state) => state.shipping);
  const total = useCartStore((state) => state.total);
  const hydrateCart = useCartStore((state) => state.hydrateCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const isLoading = useCartStore((state) => state.isLoading);
  const [pageError, setPageError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCart() {
      try {
        await hydrateCart();
      } catch (error) {
        if (active) {
          setPageError("Savat ma'lumotlarini yuklab bo'lmadi.");
        }
      }
    }

    loadCart();
    return () => {
      active = false;
    };
  }, [hydrateCart]);

  async function handleQuantity(itemId, nextQuantity) {
    setPageError("");
    try {
      await updateQuantity(itemId, nextQuantity);
    } catch (error) {
      setPageError(error?.response?.data?.quantity?.[0] || "Miqdorni yangilab bo'lmadi.");
    }
  }

  async function handleRemove(itemId) {
    setPageError("");
    try {
      await removeItem(itemId);
    } catch (error) {
      setPageError("Mahsulotni savatdan o'chirib bo'lmadi.");
    }
  }

  if (!items.length && !isLoading) {
    return (
      <div className="container-shell py-20">
        <div className="surface-card rounded-3xl p-10 text-center">
          <p className="page-title">Savat hozircha bo'sh</p>
          <p className="mt-3 text-muted">Katalogdan mahsulot tanlab, bu yerga qo'shishingiz mumkin.</p>
          <Link
            to="/catalog"
            className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lift"
          >
            Xaridni boshlash
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="page-title">Savat</h1>
              <p className="mt-2 text-sm text-muted">Backend bilan sinxronlangan savat shu yerda boshqariladi.</p>
            </div>
            {isLoading ? <p className="text-sm text-muted">Yangilanmoqda...</p> : null}
          </div>

          {pageError ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{pageError}</div>
          ) : null}

          {items.map((item) => (
            <div key={item.id} className="surface-card flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-28 w-28 rounded-2xl object-cover" />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-panel text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  ShopHub
                </div>
              )}

              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">{item.brand || "Mahsulot"}</p>
                <p className="mt-2 text-lg font-semibold text-ink">{item.name}</p>
                {item.variantLabel ? <p className="mt-1 text-sm text-muted">{item.variantLabel}</p> : null}
                <p className="mt-2 text-sm text-muted">{formatPrice(item.price)}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  className="h-10 w-10 rounded-xl border border-border disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={isLoading || item.quantity <= 1}
                  onClick={() => handleQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                <button
                  className="h-10 w-10 rounded-xl border border-border disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={isLoading || item.quantity >= item.stock}
                  onClick={() => handleQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-ink">{formatPrice(item.lineTotal)}</p>
                <p className="mt-1 text-xs text-muted">Omborda: {item.stock}</p>
                <button className="mt-3 text-sm font-semibold text-rose-600" onClick={() => handleRemove(item.id)}>
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="surface-card h-fit rounded-3xl p-6">
          <p className="text-lg font-semibold text-ink">Buyurtma hisoboti</p>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Mahsulotlar jami</span>
              <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Yetkazib berish</span>
              <span className="font-semibold text-ink">{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-4">
              <span className="font-semibold text-ink">Jami</span>
              <span className="text-lg font-bold text-ink">{formatPrice(total)}</span>
            </div>
          </div>
          <Link to="/checkout" className="mt-6 block">
            <Button className="w-full" disabled={!items.length || isLoading}>
              Rasmiylashtirishga o'tish
            </Button>
          </Link>
        </aside>
      </div>
    </div>
  );
}
