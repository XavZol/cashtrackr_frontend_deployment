import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "auth": "url('/grafico.svg')"
      },
      backgroundSize: {
        '30': '30rem'
      }
    },
  },
  plugins: [
    // Forms: better default form styles
    require('@tailwindcss/forms')
    // Typography (prose) for rich text
    // require('@tailwindcss/typography'),
    // Aspect ratio utilities
    // require('@tailwindcss/aspect-ratio'),
    // Line clamp utilities
    // require('@tailwindcss/line-clamp'),
    // Animation utilities
    // require('tailwindcss-animate'),
    // Optional plugins you can enable:
    // require('daisyui'),
    // require('flowbite/plugin'),
  ],
};
export default config;
