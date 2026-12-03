/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Steel blue-grey scale - neutral, "oficina" feel for backgrounds and borders
        primary: {
          DEFAULT: '#64748B',
          50: '#F4F6F9',
          100: '#E6EAF0',
          200: '#CBD3DE',
          300: '#A5B1C2',
          400: '#7E8CA2',
          500: '#64748B',
          600: '#4E5B70',
          700: '#3F4A5C',
          800: '#2E3646',
          900: '#1E2430',
        },
        // Signal red - automotive accent used for CTAs and highlights
        secondary: {
          DEFAULT: '#DC2626',
          50: '#FEF2F2',
          100: '#FDE1E1',
          200: '#FAC0C0',
          300: '#F59393',
          400: '#EE5E5E',
          500: '#E33B3B',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#931A1A',
          900: '#771B1B',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          600: '#1DA851',
        },
        dark: '#11151C',
        surface: '#FAFBFC',
        ink: {
          DEFAULT: '#1C222B',
          muted: '#5B6573',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgb(17 21 28 / 0.08)',
        card: '0 8px 24px -8px rgb(17 21 28 / 0.16)',
        elevated: '0 20px 40px -12px rgb(17 21 28 / 0.28)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      maxWidth: {
        container: '72rem',
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out both',
        slideUp: 'slideUp 0.6s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
