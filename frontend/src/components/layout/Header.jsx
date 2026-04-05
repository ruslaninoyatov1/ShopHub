import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuthStore } from "../../store/useAuthStore";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import { Input } from "../ui/Input";

export function Header() {
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  function handleSearchSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const search = formData.get("search") || "";
    navigate(`/catalog?search=${encodeURIComponent(search)}`);
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/50 bg-white/85 backdrop-blur-xl">
      <div className="bg-night py-2 text-center text-xs font-medium text-white">
        Bugungi tanlov: saralangan bo'limlarda foydali narxlar va tez yetkazib berish.
      </div>
      <div className="container-shell">
        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-ink">
              Shop<span className="text-brand-600">Hub</span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
              <NavLink to="/" className="hover:text-ink">
                Bosh sahifa
              </NavLink>
              <NavLink to="/catalog" className="hover:text-ink">
                Katalog
              </NavLink>
              <NavLink to="/wishlist" className="hover:text-ink">
                Sevimlilar ({wishlistItems.length})
              </NavLink>
              <NavLink to="/profile" className="hover:text-ink">
                Kabinet
              </NavLink>
            </nav>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-3 lg:max-w-2xl">
            <Input
              name="search"
              className="border-white/70 bg-white/90"
              placeholder="Mahsulot, brend yoki bo'lim bo'yicha qidiring..."
            />
            <button className="rounded-2xl bg-night px-5 text-sm font-semibold text-white transition hover:bg-brand-700">
              Izlash
            </button>
          </form>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link to="/profile" className="rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink">
                  {user.first_name ? `${user.first_name} ${user.last_name || ""}`.trim() : "Kabinet"}
                </Link>
                <button
                  className="rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:border-brand-200 hover:bg-brand-50"
                  onClick={handleLogout}
                >
                  Chiqish
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink">
                  Ro'yxatdan o'tish
                </Link>
                <Link to="/login" className="rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink">
                  Kirish
                </Link>
              </>
            )}
            <Link to="/cart" className="rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-lift">
              Savat ({cartItems.length})
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
