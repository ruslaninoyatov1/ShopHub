import { Link } from "react-router-dom";

import { formatPrice } from "../lib/format";
import { useWishlistStore } from "../store/useWishlistStore";

export function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);

  return (
    <div className="container-shell py-12">
      <h1 className="page-title">Sevimlilar</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Hozircha brauzer xotirasida vaqtincha saqlanadi. Keyin tizimga kirgan foydalanuvchi uchun server bilan ulanadi.
      </p>

      {!items.length ? (
        <div className="surface-card mt-8 rounded-3xl p-10 text-center">
          <p className="text-lg font-semibold text-ink">Sevimlilar ro'yxati bo'sh</p>
          <Link to="/catalog" className="mt-5 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
            Mahsulotlarni ko'rish
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="surface-card overflow-hidden rounded-3xl">
              <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">{item.brand}</p>
                <p className="mt-2 text-lg font-semibold text-ink">{item.name}</p>
                <p className="mt-3 text-sm font-semibold text-ink">{formatPrice(item.price)}</p>
                <button className="mt-4 text-sm font-semibold text-rose-600" onClick={() => toggleItem(item)}>
                  Olib tashlash
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
