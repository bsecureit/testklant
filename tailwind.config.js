export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   '#02d27b',
        secondary: '#192730',
        teal:      '#1EB9A6',
        sky:       '#6EC1E4',
        muted:     '#7A7A7A',
        dark:      '#262626',
        footer:    '#1a3446',
      },
      fontFamily: {
        sans:  ['Montserrat', 'sans-serif'],
        serif: ['Roboto Slab', 'serif'],
        body:  ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
