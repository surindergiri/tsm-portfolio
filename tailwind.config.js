/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // blue-500
        secondary: '#1e3a8a', // blue-900
        background: '#f3f4f6', // gray-100 (Light Mode)
        surface: '#ffffff', // white
        text: '#1f2937', // gray-800
        accent: '#2563eb', // blue-600
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
