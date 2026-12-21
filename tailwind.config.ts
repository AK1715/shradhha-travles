import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15184A", saffron: "#F26B1D", signal: "#C62828", paper: "#F3F5FB", road: "#0D1040",
        background: "var(--background)", foreground: "var(--foreground)",
        primary: "var(--primary)", "primary-foreground": "var(--primary-foreground)",
        muted: "var(--muted)", "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)", input: "var(--input)", ring: "var(--ring)", destructive: "var(--destructive)",
      },
      fontFamily: { sans: ["var(--font-body)", "sans-serif"], display: ["var(--font-display)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
