import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#8BA7F8",
          50: "#F2F5FF",
          100: "#E0E7FF",
          200: "#BFC9FF",
          300: "#9EA9FF",
          400: "#7D89FF",
          500: "#5C69FF",
          600: "#3B49FF",
          700: "#1A29FF",
          800: "#0010E6",
          900: "#0000B3",
        },
      },
    },
  },
  plugins: [],
};

export default config;
