export function Badge({ children, tone = "brand" }) {
  const tones = {
    brand: "bg-brand-100 text-brand-700",
    accent: "bg-amber-100 text-amber-700",
    muted: "bg-slate-100 text-slate-700",
    success: "bg-emerald-100 text-emerald-700"
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

