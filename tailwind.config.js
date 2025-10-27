module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Growth & Success
        primary: {
          50: "#E8F8F0", // green-50
          100: "#D1F2E1", // green-100
          200: "#A3E5C3", // green-200
          300: "#75D8A5", // green-300
          400: "#47CB87", // green-400
          500: "#2ECC71", // green-500
          600: "#25A35A", // green-600
          700: "#1C7A43", // green-700
          800: "#13512C", // green-800
          900: "#0A2815", // green-900
          DEFAULT: "#2ECC71" // green-500
        },
        // Secondary Colors - Trust & Technology
        secondary: {
          50: "#EBF5FE", // blue-50
          100: "#D7EBFD", // blue-100
          200: "#AFD7FB", // blue-200
          300: "#87C3F9", // blue-300
          400: "#5FAFF7", // blue-400
          500: "#3498DB", // blue-500
          600: "#2A7AAF", // blue-600
          700: "#1F5B83", // blue-700
          800: "#153D57", // blue-800
          900: "#0A1E2B", // blue-900
          DEFAULT: "#3498DB" // blue-500
        },
        // Accent Colors - Urgency & CTAs
        accent: {
          50: "#FDF2F1", // red-50
          100: "#FBE5E3", // red-100
          200: "#F7CBC7", // red-200
          300: "#F3B1AB", // red-300
          400: "#EF978F", // red-400
          500: "#E74C3C", // red-500
          600: "#B93D30", // red-600
          700: "#8B2E24", // red-700
          800: "#5C1F18", // red-800
          900: "#2E0F0C", // red-900
          DEFAULT: "#E74C3C" // red-500
        },
        // Background Colors
        background: "#FAFBFC", // gray-50
        surface: "#FFFFFF", // white
        
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-800
          secondary: "#7F8C8D" // gray-500
        },
        
        // Status Colors
        success: {
          50: "#E8F6F0", // green-50
          100: "#D1EDE1", // green-100
          500: "#27AE60", // green-600
          DEFAULT: "#27AE60" // green-600
        },
        warning: {
          50: "#FEF7E8", // orange-50
          100: "#FDEFD1", // orange-100
          500: "#F39C12", // orange-500
          DEFAULT: "#F39C12" // orange-500
        },
        error: {
          50: "#FEF5E8", // orange-50
          100: "#FDEBD1", // orange-100
          500: "#E67E22", // orange-600
          DEFAULT: "#E67E22" // orange-600
        },
        
        // Border Colors
        border: {
          DEFAULT: "#E5E7EB", // gray-200
          light: "#F3F4F6" // gray-100
        }
      },
      fontFamily: {
        // Headlines & CTAs
        inter: ['Inter', 'sans-serif'],
        // Body Text
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        // Technical/Code
        mono: ['JetBrains Mono', 'monospace'],
        // Default sans
        sans: ['Source Sans Pro', 'Inter', 'sans-serif']
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'subheading': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }]
      },
      boxShadow: {
        'subtle': '0 4px 6px rgba(0, 0, 0, 0.07)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'hover': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
        'focus': '0 0 0 3px rgba(46, 204, 113, 0.1)'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      transitionDuration: {
        'smooth': '300ms'
      },
      transitionTimingFunction: {
        'smooth': 'ease-out'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      }
    }
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.transition-smooth': {
          transition: 'all 300ms ease-out'
        },
        '.text-balance': {
          'text-wrap': 'balance'
        }
      }
      addUtilities(newUtilities)
    }
  ]
}