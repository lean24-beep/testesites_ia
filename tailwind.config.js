/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // Cores Primárias
        primary: {
          50: '#fdfbf7',
          100: '#faf6ed',
          200: '#f3e9d2',
          300: '#ebdbb7',
          400: '#dcc081',
          500: '#cda54b',  // Dourado principal
          600: '#b99544',
          700: '#9a7d39',
          800: '#7b642e',
          900: '#655226',
        },
        // Cores Secundárias (Prateado)
        secondary: {
          50: '#f8f9fa',
          100: '#f1f3f5',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',  // Prateado principal
          600: '#868e96',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
        },
        // Cores de Acento (Dourado Luxo)
        accent: {
          light: '#f4e4c1',
          DEFAULT: '#d4af37',  // Dourado luxo
          dark: '#b8941f',
        },
        // Cores Neutras Elegantes
        elegant: {
          white: '#ffffff',
          cream: '#faf8f3',
          pearl: '#f5f5f5',
          silver: '#c0c0c0',
          graphite: '#2c2c2c',
          black: '#000000',
        },
        // Cores Semânticas
        success: {
          light: '#d4edda',
          DEFAULT: '#28a745',
          dark: '#1e7e34',
        },
        warning: {
          light: '#fff3cd',
          DEFAULT: '#ffc107',
          dark: '#d39e00',
        },
        error: {
          light: '#f8d7da',
          DEFAULT: '#dc3545',
          dark: '#bd2130',
        },
        info: {
          light: '#d1ecf1',
          DEFAULT: '#17a2b8',
          dark: '#117a8b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        elegant: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        'elegant': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(205, 165, 75, 0.06)',
        'elegant-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(205, 165, 75, 0.05)',
        'gold': '0 4px 14px 0 rgba(212, 175, 55, 0.39)',
      },
    },
  },
  plugins: [],
}

