import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-[linear-gradient(180deg,_#f9f7ff_0%,_#f4f0ff_100%)]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-2xl font-extrabold tracking-tight text-ink">
            Shop<span className="text-brand-600">Hub</span>
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            Zamonaviy onlayn savdo maydoni: saralangan mahsulotlar, qulay checkout va ishonch uyg'otadigan toza interfeys.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-muted">
            <span className="rounded-full bg-white px-4 py-2">Tez yetkazish</span>
            <span className="rounded-full bg-white px-4 py-2">Ishonchli servis</span>
            <span className="rounded-full bg-white px-4 py-2">Mobil uchun qulay</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">Bo'limlar</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-ink">
            <Link to="/">Bosh sahifa</Link>
            <Link to="/catalog">Katalog</Link>
            <Link to="/wishlist">Sevimlilar</Link>
            <Link to="/profile">Kabinet</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">Aloqa</p>
          <div className="mt-4 space-y-3 text-sm text-ink">
            <p>+998 90 000 00 00</p>
            <p>support@shophub.uz</p>
            <p>Toshkent, O'zbekiston</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
