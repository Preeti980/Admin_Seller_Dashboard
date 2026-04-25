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
        bg: {
          primary: "#0f1117",
          sidebar: "#161b27",
          card: "#1c2333",
          card2: "#212840",
        },
        border: {
          DEFAULT: "#2a3045",
          hover: "#3a4060",
        },
        accent: {
          DEFAULT: "#6c63ff",
          hover: "#5a52e0",
          teal: "#4fd1c5",
        },
        status: {
          green: "#48bb78",
          amber: "#f6ad55",
          red: "#fc8181",
          blue: "#63b3ed",
        },
        text: {
          primary: "#e8eaf0",
          muted: "#7b8499",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
