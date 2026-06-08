/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Real ENH Consulting brand palette (sampled from enh.consulting)
      colors: {
        gold: '#ebae5f', // primary amber accent — headings, buttons, highlights
        orange: '#d45b08', // deep orange — eyebrow labels, accents, marquee
        brown: '#855619', // brown — section headings
        brownDark: '#3d1f00',
        ink: {
          900: '#1a0d00', // darkest brown-black
          800: '#1b0e01',
          700: '#1f1103',
          600: '#2c1500', // hero / dark section base, primary text
        },
        cream: {
          50: '#fffdf9',
          100: '#fff8ee', // main light background
          200: '#f9f3e8', // muted section background
          300: '#f5deb3', // wheat — light button fill
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #ebae5f 0%, #d45b08 100%)',
        'hero-banner': "url('/hero-banner.png')",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        countup: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        countup: 'countup 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
