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
        black: '#1C1B1B',
        darkGrey: '#252525',
        grey: '#707070',
        lightGray: '#E0E0E0',
        white: '#FFFFFF',
        yellow: '#FBBE00',
      },
      fontSize: {
        'h1': '50px',
        'h2': '46px',
        'h3': '42px',
        'h4': '38px',
        'h5': '34px',
        'h6': '30px',
        'h7': '26px',
        'h8': '22px',
        'p1': '18px',
        'p2': '16px',
        'p3': '14px',
        'p4': '12px',
      },
      screens: {
        'mobile': '320px',
        'tablet': '640px',
        'laptop': '1024px',
        'desktop': '1280px',
      },
    },
  },
  plugins: [],
};
export default config;
