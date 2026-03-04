/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          600: '#4F46E5',
          700: '#4338CA',
        },
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        slate: {
          50: '#F8FAFC',
          800: '#1E293B',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
