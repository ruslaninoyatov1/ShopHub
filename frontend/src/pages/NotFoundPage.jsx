import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="container-shell py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 page-title">Sahifa topilmadi</h1>
      <p className="mt-3 text-sm leading-7 text-muted">Link noto'g'ri bo'lishi mumkin yoki sahifa hali ishlab chiqilmagan.</p>
      <Link to="/" className="mt-6 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
