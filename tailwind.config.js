/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Ocean inspired
        'primary-blue': '#0066CC',
        'primary-teal': '#17A2B8',
        'accent-coral': '#FF6B6B',
        
        // Semantic
        'success-green': '#28A745',
        'warning-amber': '#FFC107',
        'danger-red': '#DC3545',
        
        // Neutrals
        'gray-900': '#212529',
        'gray-600': '#6C757D',
        'gray-300': '#DEE2E6',
        'gray-100': '#F8F9FA',
      },
      fontFamily: {
        'primary': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        'display': ['Plus Jakarta Sans', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'DEFAULT': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.1)',
        'card-hover': '0 8px 16px rgba(0,0,0,0.15)',
        'primary': '0 4px 12px rgba(0,102,204,0.3)',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      }
    },
  },
  plugins: [],
}