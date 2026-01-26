/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}", // In case you add React components to constants later
    "./app.json", // Expo configuration that might reference classes
  ],
  theme: {},
  plugins: [],
}
