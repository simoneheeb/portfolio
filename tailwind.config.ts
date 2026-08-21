import type { Config } from 'tailwindcss';

// Design tokens for Simone Heeb's portfolio: a "systems / engineering
// console" identity — deep ink background, warm paper for contrast
// sections, and a single signal-amber accent standing in for an
// "online / available" status light throughout the page.
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220', // primary dark background
        paper: '#F6F4EF', // light contrast sections
        signal: '#D6A82F', // amber accent — "status" color
        slate: '#3E5C76', // secondary cool accent
        line: '#1E2A3D', // hairline borders on dark sections
        mist: '#8B97A8', // muted body text on dark backgrounds
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
};

export default config;
