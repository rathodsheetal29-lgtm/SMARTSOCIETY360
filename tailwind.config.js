export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#102B27',
        ivory: '#F4F0E7',
        emerald: {
          muted: '#668B78',
          bright: '#4E9A74',
        },
        terracotta: '#C87855',
        charcoal: '#202723',
        gold: '#C8A96A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
