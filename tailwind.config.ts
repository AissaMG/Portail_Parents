import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          dark: '#1E40AF',
          light: '#EFF6FF',
        },
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        orange: {
          DEFAULT: '#F97316',
          light: '#FED7AA',
        },
        textGray: '#6B7280',
        blueGradient: {
          from: '#3B82F6',
          to: '#1E40AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'card-hover': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
      backgroundImage: {
        'gradient-blue': 'linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)',
        'gradient-hero': 'linear-gradient(135deg, #60A5FA 0%, #2563EB 50%, #1E40AF 100%)',
      },
    },
  },
  plugins: [],
}
export default config
