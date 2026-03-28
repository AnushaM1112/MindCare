/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          600: '#3b82f6',
          700: '#1d4ed8',
          800: '#1e40af',
        }
      },
    },
  },
  plugins: [],
}
