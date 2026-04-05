import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { formatPrice } from "../lib/format";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { useWishlistStore } from "../store/useWishlistStore";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export function ProductCard({ product }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));
  const user = useAuthStore((state) => state.user);

  async function handleAddToCart() {
    if (!user) {
      navigate("/login", {
        state: {
          next: location.pathname,
          message: "Savatga qo'shish uchun avval ro'yxatdan o'ting yoki tizimga kiring."
        }
      });
      return;
    }

    setIsAdding(true);
    try {
      await addItem(product, 1);
    } catch (error) {
      const message = error?.response?.data?.quantity?.[0] || error?.response?.data?.detail || "Mahsulotni savatga qo'shib bo'lmadi.";
      window.alert(message);
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/products/${product.slug}`} className="relative block overflow-hidden bg-panel">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night/45 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.onSale ? <Badge tone="accent">Chegirma</Badge> : null}
          {product.isNew ? <Badge tone="success">Yangi</Badge> : null}
        </div>
        <div className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {product.reviewCount} ta sharh
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            {product.brand}
          </p>
          <p className="text-sm font-medium text-muted">{product.rating} / 5</p>
        </div>
        <Link to={`/products/${product.slug}`} className="mt-2 text-lg font-semibold leading-7 text-ink">
          {product.name}
        </Link>
        <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{product.shortDescription}</p>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-xl font-bold text-ink">{formatPrice(product.price)}</p>
            {product.oldPrice ? <p className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</p> : null}
          </div>
          <p className="text-sm text-muted">Ombor: {product.stock}</p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button className="w-full" onClick={handleAddToCart} disabled={isAdding}>
            {isAdding ? "Qo'shilmoqda..." : "Savatga qo'shish"}
          </Button>
          <Button className="w-full" variant="secondary" onClick={() => toggleWishlist(product)}>
            {isInWishlist ? "Saqlangan" : "Sevimlilar"}
          </Button>
        </div>
      </div>
    </article>
  );
}
