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
        primary: {
          DEFAULT: "#1B4332",
          light: "#2D6A4F",
          dark: "#0B2920",
          foreground: "#FAF9F6",
        },
        accent: {
          DEFAULT: "#C8963E",
          hover: "#D4A84A",
          dark: "rgba(200,150,62,0.12)",
        },
        background: {
          DEFAULT: "#FAF9F6",
          alt: "#F0EDE6",
        },
        surface: "#FFFFFF",
        text: {
          DEFAULT: "#1C1C1C",
          secondary: "#4A4A4A",
          muted: "#7A7A7A",
          "on-dark": "rgba(255,255,255,0.92)",
          "muted-dark": "rgba(255,255,255,0.55)",
        },
        border: "#E2DFD6",
        foreground: "#1C1C1C",
        muted: {
          DEFAULT: "#F0EDE6",
          foreground: "#4A4A4A",
        },
        destructive: {
          DEFAULT: "#b91c1c",
          foreground: "#FAF9F6",
        },
        ring: "#1B4332",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.10)",
        nav: "0 1px 0 rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.06)",
        image: "0 8px 30px rgba(0,0,0,0.15)",
      },
      borderRadius: {
        "2xl": "20px",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
