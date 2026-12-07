/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  safelist: [
    "bg-blue-500",
    "text-white",
    "text-4xl",
    "p-10",
    "rounded-xl",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}