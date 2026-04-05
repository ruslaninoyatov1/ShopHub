import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "../ui/Button";

export function HeroCarousel({ banners = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) {
    return null;
  }

  const activeBanner = banners[activeIndex];

  return (
    <section className="relative overflow-hidden">
      <div className="container-shell py-10 lg:py-14">
        <div className="relative overflow-hidden rounded-[36px] border border-border bg-night shadow-soft">
          <img
            src={activeBanner.image}
            alt={activeBanner.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${activeBanner.overlay}`} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.58))]" />

          <div className="relative grid min-h-[440px] gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:min-h-[520px] lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-14">
            <div className="flex max-w-2xl flex-col justify-between">
              <div>
                <p className="inline-flex rounded-full bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                  {activeBanner.label}
                </p>
                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {activeBanner.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
                  {activeBanner.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to={activeBanner.link}>
                    <Button className="bg-white text-night shadow-none hover:bg-white/90 hover:text-night">
                      {activeBanner.cta}
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="secondary" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                      Ro'yxatdan o'tish
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeBanner.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-start lg:justify-end">
              <div className="max-w-sm rounded-[30px] border border-white/10 bg-white/10 p-6 text-white backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                  {activeBanner.sideLabel}
                </p>
                <p className="mt-3 text-2xl font-bold tracking-tight">{activeBanner.sideTitle}</p>
                <p className="mt-3 text-sm leading-7 text-white/75">{activeBanner.sideText}</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 sm:left-10 sm:right-10 lg:left-14 lg:right-14">
            <div className="flex gap-2">
              {banners.map((banner, index) => (
                <button
                  key={banner.id}
                  className={`h-2.5 rounded-full transition ${
                    activeIndex === index ? "w-10 bg-white" : "w-2.5 bg-white/40"
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${index + 1}-banner`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white backdrop-blur"
                onClick={() => setActiveIndex((activeIndex - 1 + banners.length) % banners.length)}
                aria-label="Oldingi banner"
              >
                ‹
              </button>
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white backdrop-blur"
                onClick={() => setActiveIndex((activeIndex + 1) % banners.length)}
                aria-label="Keyingi banner"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
