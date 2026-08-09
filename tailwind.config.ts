import type { Config } from 'tailwindcss';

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
          DEFAULT: '#2E4A5E',
          dark: '#1E3342',
          deep: '#13222E',
          light: '#446780',
        },
        secondary: {
          DEFAULT: '#B5CDD1',
          light: '#EBF3F4',
          dark: '#8BAEB3',
        },
        accent: {
          gold: '#D4AF37',
          goldMuted: '#C5A059',
        },
      },
      fontFamily: {
        heading: ['Inter', 'var(--font-amharic)', 'Noto Sans Ethiopic', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'var(--font-amharic)', 'Noto Sans Ethiopic', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
