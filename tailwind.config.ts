// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: "#1E56A0",
        coral: "#E74C3C",
        spice: "#A67C52",
        sand: "#F8F5F0",
        palm: "#27AE60",
      },
      fontFamily: {
        cinzel: ["Cinzel", "serif"],
        inter: ["Inter", "sans-serif"],
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        script: ['Dancing Script', 'cursive'],
        signature: ['Great Vibes', 'cursive'],
        glitch: ['Rubik Glitch', 'cursive'],
        monoton:['Monoton' , 'cursive'],
        Press: ['Press Start 2p', 'cursive'],
        boom: ['Carneys Gallery Script Demo Ver', 'sans-serif'],
        love: ['Love Light', 'sans-serif']
      }
    },
  },
  plugins: [],
};
export default config;