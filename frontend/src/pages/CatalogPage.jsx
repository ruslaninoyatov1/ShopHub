import { useDeferredValue } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";
import { Input } from "../components/ui/Input";
import { categories, products } from "../data/mockData";

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "popular";
  const deferredSearch = useDeferredValue(search);

  const filteredProducts = products
    .filter((product) => {
      const searchLower = deferredSearch.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchLower) ||
        product.brand.toLowerCase().includes(searchLower) ||
        product.shortDescription.toLowerCase().includes(searchLower);
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort((left, right) => {
      if (sort === "price-asc") {
        return left.price - right.price;
      }
      if (sort === "price-desc") {
        return right.price - left.price;
      }
      if (sort === "newest") {
        return Number(right.isNew) - Number(left.isNew);
      }
      return right.rating - left.rating;
    });

  function updateParam(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === "all") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams);
  }

  return (
    <div className="container-shell py-12">
      <SectionHeading
        eyebrow="Katalog"
        title="Saralab ko'rish, taqqoslash va tanlash uchun qulay maydon"
        description="Qidiruv, bo'lim va saralash vositalari bilan mahsulotni tez topish mumkin. Category kartalari esa sahifaga yanada jonli ko'rinish beradi."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-6">
          <div className="surface-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Qidiruv va saralash</p>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-ink">Kalit so'z</label>
              <Input
                value={search}
                placeholder="Masalan, iPhone yoki Samsung"
                onChange={(event) => updateParam("search", event.target.value)}
              />
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-ink">Saralash</label>
              <select
                className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm outline-none transition focus:border-brand-600"
                value={sort}
                onChange={(event) => updateParam("sort", event.target.value)}
              >
                <option value="popular">Eng mashhurlari</option>
                <option value="newest">Eng yangi mahsulotlar</option>
                <option value="price-asc">Arzondan qimmatga</option>
                <option value="price-desc">Qimmatdan arzonga</option>
              </select>
            </div>
          </div>

          <div className="surface-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Bo'limlar</p>
            <div className="mt-5 space-y-3">
              <button
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  category === "all"
                    ? "border-brand-200 bg-brand-50 text-brand-700"
                    : "border-border bg-white text-ink"
                }`}
                onClick={() => updateParam("category", "all")}
              >
                <span>Barcha bo'limlar</span>
                <span className="text-xs text-muted">Hammasi</span>
              </button>

              {categories.map((item) => (
                <button
                  key={item.id}
                  className={`flex w-full items-center gap-3 rounded-[22px] border p-3 text-left transition ${
                    category === item.slug
                      ? "border-brand-200 bg-brand-50"
                      : "border-border bg-white hover:border-brand-100"
                  }`}
                  onClick={() => updateParam("category", item.slug)}
                >
                  <img src={item.image} alt={item.name} className="h-14 w-14 rounded-2xl object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                    <p className="text-xs text-muted">{item.itemCount}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section>
          <div className="surface-card overflow-hidden p-6">
            <div className="grid gap-4 md:grid-cols-3">
              {categories.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  className="group relative overflow-hidden rounded-[26px] text-left"
                  onClick={() => updateParam("category", item.slug)}
                >
                  <img src={item.image} alt={item.name} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className={`absolute inset-0 bg-gradient-to-b ${item.accent}`} />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">{item.itemCount}</p>
                    <p className="mt-1 text-xl font-bold">{item.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-sm text-muted">{filteredProducts.length} ta mahsulot topildi</p>
            <Link to="/" className="text-sm font-semibold text-brand-600">
              Bosh sahifaga qaytish
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {!filteredProducts.length ? (
            <div className="surface-card mt-6 rounded-3xl p-10 text-center">
              <p className="text-lg font-semibold text-ink">Mos mahsulot topilmadi</p>
              <p className="mt-2 text-sm text-muted">
                So'rovni biroz soddalashtirib yoki boshqa bo'limni tanlab ko'ring.
              </p>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
