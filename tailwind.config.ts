import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        school: {
          "primary": "#3b82f6",        // Blue - principal
          "secondary": "#8b5cf6",      // Purple - secondaire
          "accent": "#f59e0b",         // Amber - accent
          "neutral": "#1f2937",        // Gray dark - neutre
          "base-100": "#ffffff",       // White - background
          "base-200": "#f3f4f6",       // Gray light
          "base-300": "#e5e7eb",       // Gray lighter
          "info": "#3b82f6",           // Blue
          "success": "#10b981",        // Green
          "warning": "#f59e0b",        // Amber
          "error": "#ef4444",          // Red
        },
      },
    ],
    darkTheme: false,
    base: true,
    styled: true,
    utils: true,
  },
}
export default config
