import { Link } from "react-router-dom";

import { ProductCard } from "../components/ProductCard";
import { HeroCarousel } from "../components/home/HeroCarousel";
import { SectionHeading } from "../components/SectionHeading";
import { banners, categories, products } from "../data/mockData";

export function HomePage() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const discountProducts = products.filter((product) => product.onSale).slice(0, 4);
  const latestProducts = products.filter((product) => product.isNew).slice(0, 4);

  return (
    <div>
      <HeroCarousel banners={banners} />

      <section className="container-shell py-12">
        <SectionHeading
          eyebrow="Bo'limlar"
          title="Rasmli kategoriyalar orqali kerakli yo'nalishga tez o'ting"
          description="Har bir bo'lim alohida vizual bilan berildi, shuning uchun foydalanuvchi kerakli categoryni bir qarashda topadi."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/catalog?category=${category.slug}`}
              className="group relative overflow-hidden rounded-[30px] border border-border bg-white shadow-soft transition duration-300 hover:-translate-y-1"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${category.accent}`} />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">{category.itemCount}</p>
                <p className="mt-2 text-2xl font-bold">{category.name}</p>
                <p className="mt-2 text-sm leading-6 text-white/85">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-shell py-12">
        <SectionHeading
          eyebrow="Ko'p ko'rilganlar"
          title="Hozir xaridorlar ko'p tanlayotgan mahsulotlar"
          description="Asosiy sahifada qaror qabul qilishni tezlashtirish uchun aniq tavsifli va kuchli ko'rinishdagi kartalar ko'rsatildi."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container-shell py-8">
        <SectionHeading
          eyebrow="Chegirmadagi tanlov"
          title="Aksiya ichidagi mahsulotlar"
          description="Eski narx, yangi narx va aniq badge orqali foydali takliflar darhol ko'zga tashlanadi."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {discountProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container-shell py-8">
        <SectionHeading
          eyebrow="Yangi kelganlar"
          title="So'nggi qo'shilgan mahsulotlar"
          description="Yangi mahsulotlar uchun toza, mobilga mos va ko'zni charchatmaydigan yengil grid ishlatildi."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
