import { Navigate, useLocation } from "react-router-dom";

import { useAuthStore } from "../../store/useAuthStore";

export function ProtectedRoute({ children }) {
  const location = useLocation();
  const isAuthReady = useAuthStore((state) => state.isAuthReady);
  const user = useAuthStore((state) => state.user);

  if (!isAuthReady) {
    return (
      <div className="container-shell py-20">
        <div className="surface-card rounded-3xl p-10 text-center">
          <p className="page-title">Yuklanmoqda...</p>
          <p className="mt-3 text-sm text-muted">Foydalanuvchi holati tekshirilmoqda.</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          next: `${location.pathname}${location.search}`,
          message: "Bu bo'limdan foydalanish uchun avval tizimga kiring."
        }}
      />
    );
  }

  return children;
}
