/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class', // Add this line
  theme: {
    extend: {
      // You can add custom colors or other theme extensions here
      colors: {
        // Example custom colors:
        // primary: '#3b82f6',
        // secondary: '#1e40af',
      }
    },
  },
  plugins: [],
};