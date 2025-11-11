/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'tab': '768px',
        'laptop': '1024px',
        'custom': '991px',
      },
      colors: {
        // Professional Dark Base Colors
        'dark-base': '#10172A',      // Very Dark Blue/Charcoal (Main BG)
        'light-text': '#F1F5F9',     // Light Text (Text-light)

        // Vibrant Neon/Accent Colors
        'primary': '#0EA5E9',        // Tailwind Blue 500 (Primary button/link)
        'neon-blue': '#06B6D4',      // Cyan 500 (For highlights and accents)
        'accent': '#A7F3D0',         // Emerald 200 (Subtle highlight/glow)
        
        // Define 'dark' and 'light' to be used in index.css
        'dark': '#1E293B',           // Slate 800 (For dark elements/cards)
        'light': '#F8FAFC',          // Slate 50 (For forms/light backgrounds)
      },
    },
  },
  plugins: [],
}