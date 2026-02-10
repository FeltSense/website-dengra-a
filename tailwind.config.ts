import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4F8',
          100: '#D9E6F2',
          200: '#B3CDE5',
          300: '#7FA8D1',
          400: '#5B8BBF',
          500: '#3D6FA3',
          600: '#2F5A8A',
          700: '#234571',
          800: '#1A3358',
          900: '#122340',
        },
        secondary: {
          50: '#F5F3F0',
          100: '#E8E3DC',
          200: '#D1C7B9',
          300: '#B5A68F',
          400: '#9A8A6E',
          500: '#7D6E54',
          600: '#655845',
          700: '#4E4437',
          800: '#3A332A',
          900: '#28231E',
        },
        accent: {
          50: '#F4F1EF',
          100: '#E6DED8',
          200: '#CDBDB1',
          300: '#B09789',
          400: '#967969',
          500: '#7A5D4A',
          600: '#624A3B',
          700: '#4B392E',
          800: '#372A22',
          900: '#251D17',
        },
      },
    },
  },
  plugins: [],
};

export default config;
