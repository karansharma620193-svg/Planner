/** @type {import('tailwindcss').Config} */
module.exports = {
  
  content: [ "./app/**/*.{js,ts,jsx,tsx,mdx}", "./pages/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/**/*.{js,ts,jsx,tsx,mdx}",],
    // Or if using `src` directory: 
  darkMode: 'class',
  theme: {
    extend: {
      keyframes: {
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        typewriter: 'typewriter 4s steps(40) 1s forwards', // Custom typewriter animation
        fadeIn: 'fadeIn 2s ease-in forwards', // Fade-in animation
        fadeInDelay: 'fadeIn 2s ease-in 1s forwards', // Fade-in with delay
      },
    },
  },
  plugins: [],
}