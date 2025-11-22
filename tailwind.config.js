/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mac: {
          yellow: '#FDBF2D',
          bg: '#F7F5F2',
          sidebar: 'rgba(245, 245, 245, 0.8)',
          text: '#2C2C2C',
          border: '#E5E5E5',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
