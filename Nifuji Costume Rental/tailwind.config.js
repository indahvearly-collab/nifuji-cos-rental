/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-primary': '#A9D6F5',
        'baby-blue': '#D6ECFA',
        'cloud-white': '#F8FCFF',
        'sky-accent': '#78B9E8',
        'sky-deep': '#4A9AD4',
        'dark-navy': '#34495E',
        'soft-lavender': '#EAE7F8',
      },
      fontFamily: {
        display: ['"Quicksand"', '"Nunito"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Nunito"', 'sans-serif'],
      },
      boxShadow: {
        'soft-blue': '0 10px 30px -8px rgba(120, 185, 232, 0.25)',
        'cloud': '0 14px 40px -12px rgba(74, 154, 212, 0.18)',
        'card-hover': '0 20px 44px -12px rgba(120, 185, 232, 0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-6px) translateX(6px)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'float-gentle': 'floatGentle 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
