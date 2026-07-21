/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2B7FFF",
          hover: "#1A6CE7",
          navy: "#0B4F9A",
          darkNavy: "#072B56",
          charcoal: "#151515",
          darkLight: "#1E1E1E",
        },
        pastel: {
          blue: "#EDF5FF",
          yellow: "#FFF9E6",
          orange: "#FFF3EB",
          pink: "#FDF0F6",
          green: "#EBF8F4",
          purple: "#F3EFFF",
        }
      },
      fontFamily: {
        heading: ['Outfit', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'sky-gradient': 'linear-gradient(180deg, #1263DF 0%, #2A85F6 40%, #57A5FA 75%, #92CCFE 100%)',
        'glass-card': 'linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.08) 100%)',
        'navy-card': 'linear-gradient(135deg, #07264E 0%, #0B4F9A 50%, #2A2566 100%)',
        'btn-blue': 'linear-gradient(135deg, #2B7FFF 0%, #1765E4 100%)',
      },
      boxShadow: {
        'glass': '0 20px 40px rgba(0, 0, 0, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.4)',
        'glass-hover': '0 30px 60px rgba(0, 0, 0, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.6)',
        'glow-blue': '0 0 35px rgba(43, 127, 255, 0.45)',
        'glow-gold': '0 0 25px rgba(255, 209, 102, 0.5)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'cloud-drift-1': 'cloudDrift 42s linear infinite',
        'cloud-drift-2': 'cloudDrift 30s linear infinite',
        'cloud-drift-3': 'cloudDrift 22s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-1deg)' },
        },
        cloudDrift: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(43, 127, 255, 0.3)' },
          '50%': { boxShadow: '0 0 35px rgba(43, 127, 255, 0.7), 0 0 15px rgba(255, 255, 255, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
