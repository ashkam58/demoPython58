/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
        fontFamily: {
            'bangers': ['"Bangers"', 'cursive'],
            'comic': ['"Comic Neue"', 'cursive'],
        },
        colors: {
            'comic-yellow': '#FFD500',
            'comic-blue': '#00A8E8',
            'comic-magenta': '#FF007F',
            'comic-green': '#00E676',
            'comic-dark': '#1A1A1A',
            'jungle-deep': '#00E875',
            'neon-pink': '#FF007F',
            'neon-blue': '#00F0FF',
            'neon-green': '#39FF14',
            'neon-yellow': '#FFE600',
            'neon-purple': '#B026FF',
            'night-sky': '#0B0033'
        }
    }
  },
  plugins: [],
}
