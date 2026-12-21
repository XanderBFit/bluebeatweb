/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "F:/BLUE BEAT PRODUCTIONS WEBSITE ANTIGRAVITY/src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "F:/BLUE BEAT PRODUCTIONS WEBSITE ANTIGRAVITY/src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "F:/BLUE BEAT PRODUCTIONS WEBSITE ANTIGRAVITY/src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
