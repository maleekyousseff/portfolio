import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { cream: "#FAFAF6", ink: "#0A0A0A" },
    fontFamily: { display: ["'Bricolage Grotesque'", "sans-serif"], body: ["'Hanken Grotesk'", "sans-serif"], mono: ["'JetBrains Mono'", "monospace"] },
  }},
  plugins: [],
};
export default config;
