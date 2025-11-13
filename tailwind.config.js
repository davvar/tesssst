/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#111213',
        card: '#18191B',
        primary: '#6D6AFF',
        primaryLight: '#9D9BFF',
        secondary: '#2C2C2C',
        textPrimary: '#ffffff',
        textSecondary: '#A9A9A9',
        success: '#27AE60',
        warning: '#F2C94C',
        error: '#EB5757',
      },
    },
  },
  plugins: [],
}

