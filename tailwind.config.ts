import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        ink: "#10231F",
        paper: "#F6F8F7",
        brand: { DEFAULT: "#0F766E", dark: "#0B5750" },
        amber: { brand: "#D98E04" },
      },
    },
  },
  plugins: [],
};
export default config;
