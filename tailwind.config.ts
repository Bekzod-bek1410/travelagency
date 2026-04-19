import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: "#1FB4B4",
      },
      letterSpacing: {
        'lux-wide': '0.15em',
        'lux-wider': '0.3em',
      }
    },
  },
  plugins: [],
};
export default config;
