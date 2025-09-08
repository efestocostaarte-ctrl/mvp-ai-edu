/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0D0D0D',
        accentPurple: '#8E2DE2',
        accentPurpleLight: '#B983FF',
        accentOrange: '#FF7F50',
        accentOrangeLight: '#FFD6B0',
        accentRed: '#FF4C4C',
        accentRedLight: '#FFB3B3',
        accentBlue: '#00CFFF',
        accentGreen: '#00FFB2',
        light: '#F3F3F3',
        grayLight: '#B0B0B0',
      },
      fontFamily: {
        tech: ['"JetBrains Mono"', 'monospace', 'ui-monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glowPurple: '0 0 10px #8E2DE2, 0 0 20px #8E2DE2',
        glowOrange: '0 0 10px #FF7F50, 0 0 20px #FF7F50',
        glowRed: '0 0 10px #FF4C4C, 0 0 20px #FF4C4C',
        neumorph: 'inset 2px 2px 8px #222, inset -2px -2px 8px #111',
      },
      animation: {
        'gradient': 'gradientMove 8s ease-in-out infinite',
        'fade-in': 'fadeIn 1.5s ease',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        gradientMove: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
};
