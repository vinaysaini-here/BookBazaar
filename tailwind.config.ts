import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8f6f1",
        foreground: "#1f2937",
        card: "#ffffff",
        border: "#e5e7eb",
        muted: "#6b7280",
        primary: "#1f4d3d",
        accent: "#dbe9e1",
        warm: "#f4ede1",
        destructive: "#b91c1c"
      },
      boxShadow: {
        soft: "0 14px 40px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        xl: "1.25rem"
      },
      backgroundImage: {
        "grain-light":
          "radial-gradient(circle at top left, rgba(219, 233, 225, 0.8), transparent 40%), linear-gradient(180deg, rgba(255,255,255,0.92), rgba(248,246,241,0.96))"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};

export default config;
