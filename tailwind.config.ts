import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: "#1A1A2E",
          light: "#22223A",
          dark: "#131325",
        },
        accent: {
          DEFAULT: "#E84C2B",
          light: "#FF6B4A",
          dark: "#C73E20",
        },
        surface: {
          DEFAULT: "#F5F5F5",
          card: "#FFFFFF",
          muted: "#F0F0F0",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        pill: "999px",
      },
    },
  },
  plugins: [],
};
export default config;
