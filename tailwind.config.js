module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        accent: {
          light: '#06b6d4',
          DEFAULT: '#0891b2',
          dark: '#0e7490',
        }
      },
      animation: {
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'morph-blob': 'morph-blob 10s ease-in-out infinite',
        'pulse-scale': 'pulse-scale 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 3s ease infinite',
        'ping-slow': 'ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '33%': { transform: 'translateY(-20px) translateX(10px)' },
          '66%': { transform: 'translateY(10px) translateX(-10px)' },
        },
        'morph-blob': {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '25%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '50%': { borderRadius: '40% 60% 60% 40% / 70% 30% 50% 60%' },
          '75%': { borderRadius: '70% 30% 40% 60% / 40% 70% 60% 50%' },
        },
        'pulse-scale': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.05)', opacity: '0.3' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'ping-slow': {
          '75%, 100%': {
            transform: 'scale(2)',
            opacity: '0',
          },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    // Border colors for divisions
    'border-yellow-500',
    'border-purple-500',
    'border-cyan-500',
    'border-pink-500',
    'border-green-500',
    'border-blue-500',
    
    // Background colors
    'bg-yellow-50',
    'bg-yellow-100',
    'bg-yellow-200',
    'bg-purple-50',
    'bg-purple-100',
    'bg-purple-200',
    'bg-cyan-50',
    'bg-cyan-100',
    'bg-cyan-200',
    'bg-pink-50',
    'bg-pink-100',
    'bg-pink-200',
    'bg-green-50',
    'bg-green-100',
    'bg-green-200',
    'bg-blue-50',
    'bg-blue-100',
    'bg-blue-200',
    
    // Text colors
    'text-yellow-700',
    'text-yellow-800',
    'text-purple-700',
    'text-purple-800',
    'text-cyan-700',
    'text-cyan-800',
    'text-pink-700',
    'text-pink-800',
    
    // Gradient backgrounds
    'from-yellow-500',
    'to-yellow-600',
    'from-purple-500',
    'to-purple-600',
    'from-cyan-500',
    'to-cyan-600',
    'from-pink-500',
    'to-pink-600',
    
    // Border for decorative corners
    'border-yellow-300',
    'border-purple-300',
    'border-cyan-300',
    'border-pink-300',
  ],
};