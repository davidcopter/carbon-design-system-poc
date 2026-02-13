const designTokens = require('@company/design-tokens/build/tailwind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      ...designTokens.theme.extend
    }
  },
  plugins: [],
}
