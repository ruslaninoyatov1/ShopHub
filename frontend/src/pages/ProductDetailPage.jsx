import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { ProductCard } from "../components/ProductCard";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { categories, products } from "../data/mockData";
import { formatPrice } from "../lib/format";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { useWishlistStore } from "../store/useWishlistStore";

export function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const product = products.find((item) => item.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(product?.id));
  const user = useAuthStore((state) => state.user);

  if (!product) {
    return (
      <div className="container-shell py-20">
        <p className="page-title">Mahsulot topilmadi</p>
      </div>
    );
  }

  const categoryInfo = categories.find((item) => item.slug === product.category);
  const similarProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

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
      await addItem(product, quantity);
    } catch (error) {
      const message = error?.response?.data?.quantity?.[0] || error?.response?.data?.detail || "Mahsulotni savatga qo'shib bo'lmadi.";
      window.alert(message);
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <div className="container-shell py-12">
      <div className="mb-6 text-sm text-muted">
        <Link to="/">Bosh sahifa</Link> / <Link to="/catalog">Katalog</Link> / {product.name}
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="relative overflow-hidden rounded-[32px] bg-panel">
            <img
              src={product.gallery[selectedImage]}
              alt={product.name}
              className="h-[420px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {product.onSale ? <Badge tone="accent">Chegirma</Badge> : null}
              {product.isNew ? <Badge tone="success">Yangi kelgan</Badge> : null}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {product.gallery.map((image, index) => (
              <button
                key={image}
                className={`overflow-hidden rounded-[24px] border transition ${
                  selectedImage === index ? "border-brand-600 shadow-soft" : "border-border"
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={product.name} className="h-28 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="surface-card p-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="brand">{product.brand}</Badge>
              {categoryInfo ? <Badge tone="muted">{categoryInfo.name}</Badge> : null}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-base leading-8 text-muted">{product.description}</p>

            <div className="mt-6 flex items-end gap-4">
              <p className="text-3xl font-extrabold text-ink">{formatPrice(product.price)}</p>
              {product.oldPrice ? (
                <p className="pb-1 text-base text-muted line-through">{formatPrice(product.oldPrice)}</p>
              ) : null}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-panel p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Reyting</p>
                <p className="mt-2 text-lg font-bold text-ink">{product.rating} / 5</p>
              </div>
              <div className="rounded-2xl bg-panel p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Sharhlar</p>
                <p className="mt-2 text-lg font-bold text-ink">{product.reviewCount} ta</p>
              </div>
              <div className="rounded-2xl bg-panel p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Ombor</p>
                <p className="mt-2 text-lg font-bold text-ink">{product.stock} dona</p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                className="h-11 w-11 rounded-2xl border border-border bg-white text-lg"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                -
              </button>
              <div className="flex h-11 w-16 items-center justify-center rounded-2xl border border-border bg-white text-sm font-semibold">
                {quantity}
              </div>
              <button
                className="h-11 w-11 rounded-2xl border border-border bg-white text-lg"
                onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
              >
                +
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button onClick={handleAddToCart} disabled={isAdding}>
                {isAdding ? "Qo'shilmoqda..." : "Savatga qo'shish"}
              </Button>
              <Button variant="secondary" onClick={() => toggleWishlist(product)}>
                {isInWishlist ? "Sevimlilardan olish" : "Sevimlilarga saqlash"}
              </Button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border p-4">
                <p className="text-sm font-semibold text-ink">Tez jo'natish</p>
                <p className="mt-2 text-sm leading-6 text-muted">Mavjud mahsulotlar bo'yicha tez buyurtma tasdiqlanadi.</p>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-sm font-semibold text-ink">Qulay to'lov</p>
                <p className="mt-2 text-sm leading-6 text-muted">Boshlang'ich bosqichda yetkazib berganda to'lash imkoniyati mavjud.</p>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-sm font-semibold text-ink">Ishonchli tavsif</p>
                <p className="mt-2 text-sm leading-6 text-muted">Mahsulot tavsifi va xususiyatlari sodda ko'rinishda beriladi.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[28px] border border-border bg-white p-6 shadow-soft">
            <p className="text-lg font-semibold text-ink">Texnik xususiyatlar</p>
            <div className="mt-5 space-y-3">
              {product.specs.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 border-b border-border pb-3 text-sm">
                  <span className="text-muted">{label}</span>
                  <span className="font-semibold text-ink">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <div>
          <p className="eyebrow inline-flex rounded-full bg-brand-50 px-3 py-1.5">Shu turkumdan</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink">O'xshash mahsulotlar</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {similarProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
