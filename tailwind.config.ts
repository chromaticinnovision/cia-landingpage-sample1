import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        agar: {
          night: "#100b08",
          bark: "#20130d",
          walnut: "#392216",
          ember: "#8f5527",
          amber: "#c9873b",
          gold: "#e9c46f",
          cream: "#f5ecdc",
          mist: "#c7b8a0",
          sage: "#7f8b68"
        }
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif"
        ],
        body: [
          "var(--font-body)",
          "Inter",
          "Avenir Next",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ]
      },
      boxShadow: {
        glow: "0 24px 70px rgba(201, 135, 59, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
