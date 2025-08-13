/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Homoarakhn Cyrillic', 'serif'],
        'serif': ['Homoarakhn Cyrillic', 'serif'],
        'mono': ['Homoarakhn Cyrillic', 'serif'],
        'homoarakhn': ['Homoarakhn Cyrillic', 'serif'],
      },
    },
  },
  plugins: [],
} 