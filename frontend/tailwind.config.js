/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f4ff",
          100: "#efe8ff",
          500: "#7c3aed",
          600: "#6d28d9",
          700: "#5b21b6"
        },
        ink: "#111827",
        muted: "#667085",
        border: "#e7e5ef",
        panel: "#f8f7fb",
        accent: "#f59e0b",
        sand: "#fbf7f0",
        night: "#0f172a"
      },
      boxShadow: {
        soft: "0 24px 60px -28px rgba(15, 23, 42, 0.22)",
        lift: "0 30px 70px -30px rgba(109, 40, 217, 0.28)"
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "mesh-glow":
          "radial-gradient(circle at top left, rgba(124,58,237,0.18), transparent 36%), radial-gradient(circle at 85% 15%, rgba(245,158,11,0.14), transparent 28%), linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)"
      }
    }
  },
  plugins: []
};
