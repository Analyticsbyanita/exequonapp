/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'exequon-black': '#0D0D0D',
        'exequon-charcoal': '#1A1A1A',
        'exequon-blue': '#3AA6FF',
        'exequon-blue-light': '#49B0FF',
        'exequon-silver': '#C0C0C0',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'sci-fi-pattern': 'linear-gradient(135deg, rgba(58, 166, 255, 0.1) 0%, rgba(73, 176, 255, 0.05) 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(58, 166, 255, 0.5)',
        'glow-blue-lg': '0 0 40px rgba(58, 166, 255, 0.6)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}







