import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import { Button } from "../components/ui/Button";
import { api } from "../lib/api";
import { formatDate, formatPrice } from "../lib/format";

export function OrderSuccessPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState(location.state?.order || null);
  const [isLoading, setIsLoading] = useState(!location.state?.order);
  const [error, setError] = useState("");

  useEffect(() => {
    const orderId = searchParams.get("order");
    if (order || !orderId) {
      setIsLoading(false);
      return;
    }

    let active = true;

    async function loadOrder() {
      try {
        const { data } = await api.get(`/orders/${orderId}/`);
        if (active) {
          setOrder(data);
        }
      } catch (fetchError) {
        if (active) {
          setError("Buyurtma ma'lumotini yuklab bo'lmadi.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadOrder();
    return () => {
      active = false;
    };
  }, [order, searchParams]);

  return (
    <div className="container-shell py-20">
      <div className="mx-auto max-w-3xl surface-card rounded-[32px] p-8 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">
          ✓
        </div>

        <p className="mt-6 text-center text-sm font-semibold uppercase tracking-[0.16em] text-emerald-600">
          Buyurtma qabul qilindi
        </p>
        <h1 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Xaridingiz muvaffaqiyatli rasmiylashtirildi
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-muted">
          Buyurtma real backend tizimida yaratildi va endi kabinetdagi <span className="font-semibold text-ink">Buyurtmalarim</span>{" "}
          bo'limida kuzatib boriladi.
        </p>

        {isLoading ? (
          <div className="mt-8 rounded-[24px] border border-border bg-panel p-6 text-center text-sm text-muted">
            Buyurtma tafsiloti yuklanmoqda...
          </div>
        ) : null}

        {error ? (
          <div className="mt-8 rounded-[24px] border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">{error}</div>
        ) : null}

        {order ? (
          <div className="mt-8 grid gap-4 rounded-[28px] border border-border bg-panel p-6 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Buyurtma raqami</p>
              <p className="mt-2 text-xl font-bold text-ink">#{order.order_number}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Yaratilgan sana</p>
              <p className="mt-2 text-xl font-bold text-ink">{formatDate(order.created_at)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Status</p>
              <p className="mt-2 text-base font-semibold text-ink">{order.status_display}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Yakuniy summa</p>
              <p className="mt-2 text-xl font-bold text-ink">{formatPrice(order.final_amount)}</p>
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/profile">
            <Button className="w-full sm:w-auto">Buyurtmalarimga o'tish</Button>
          </Link>
          <Link to="/catalog">
            <Button variant="secondary" className="w-full sm:w-auto">
              Xaridni davom ettirish
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
