export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#1d1d1d',
          sub: '#161616',
          card: '#222222',
          deep: '#111111',
        },
        navy: {
          DEFAULT: '#142B36',
          deep: '#0E1F27',
          light: '#1C3B4A',
        },
        charcoal: {
          DEFAULT: '#1E2528',
          soft: '#2B3438',
        },
        ivory: '#F7F4ED',
        cream: '#EEE9DF',
        gold: {
          DEFAULT: '#B79A68',
          dark: '#967B4C',
          light: '#D3BA8D',
          pale: '#E9DCC3',
        },
        muted: '#9A9F9E',
        // Semantic aliases aligned to the dark SomTexFab-inspired luxury theme
        bone: '#1d1d1d',
        linen: '#161616',
        sand: '#242424',
        stone: '#333333',
        ink: {
          DEFAULT: '#FFFFFF',
          soft: '#DDDDDD',
          muted: '#9A9F9E',
        },
        clay: {
          DEFAULT: '#B79A68',
          dark: '#967B4C',
          light: '#D3BA8D',
        },
      },
      fontFamily: {
        sans: ['Sora', 'Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Playfair Display', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.28)',
        lift: '0 20px 50px -12px rgba(0,0,0,0.65)',
        gold: '0 8px 30px -8px rgba(183,154,104,0.38)',
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      maxWidth: {
        shell: '84rem',
      },
    },
  },
};
