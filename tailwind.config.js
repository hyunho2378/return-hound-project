/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand:        '#F5C518',
        brandStrong:  '#D4A800',
        danger:       '#FF4B4B',
        dangerStrong: '#E53E3E',
        bg:           '#141416',
        card:         '#1E1E22',
        elevated:     '#28282E',
        text:         '#FFFFFF',
        textSub:      '#8A8A9A',
        textMuted:    '#5A5A6A',
        border:       '#2A2A32',
        borderHover:  '#3A3A45',
        chartInactive:'#9A9A9A',
        warn:         '#E5484D',
        ok:           '#10B981',
      },
    },
  },
  plugins: [],
};
