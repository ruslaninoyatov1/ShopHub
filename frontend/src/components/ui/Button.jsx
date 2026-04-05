export function Button({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}) {
  const variants = {
    primary: "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lift hover:translate-y-[-1px] hover:from-brand-700 hover:to-brand-600",
    secondary: "border border-border bg-white text-ink hover:border-brand-200 hover:bg-brand-50",
    ghost: "bg-panel text-ink hover:bg-brand-50"
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
