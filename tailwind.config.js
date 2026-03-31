/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f8f7f4",
        "bg-alt": "#f0efe9",
        "bg-dark": "#0f1923",
        "bg-dark2": "#162030",
        "bg-dark3": "#1e2d3d",
        text: "#1a1a1a",
        "text-2": "#4a4a4a",
        "text-3": "#7a7a7a",
        "text-on-dark": "rgba(255,255,255,0.9)",
        "text-muted-dark": "rgba(255,255,255,0.5)",
        amber: "#e8a020",
        "amber-hover": "#f0b535",
        "amber-dark": "rgba(232,160,32,0.12)",
        border: "#e2e0d8",
        white: "#ffffff",
      },
      fontFamily: {
        heading: ["var(--font-barlow)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)",
        "card-hover": "0 8px 30px rgba(0,0,0,0.10)",
        btn: "0 2px 8px rgba(0,0,0,0.08)",
        nav: "0 1px 0 rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        pill: "9999px",
        xl: "16px",
        "2xl": "20px",
      },
      maxWidth: {
        content: "1160px",
      },
      spacing: {
        18: "4.5rem",   /* 72px */
        22: "5.5rem",   /* 88px */
        /* 8px base: 8,16,24,32,48,64,96,128 are already in Tailwind */
        /* as 2,4,6,8,12,16,24,32 respectively */
      },
    },
  },
  plugins: [],
};
