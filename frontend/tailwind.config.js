/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Palette de couleurs personnalisée pour une interface de tableau de bord sombre professionnelle
      colors: {
        dark: {
          900: '#0f1115', // Arrière-plan principal
          800: '#1c1f26', // Arrière-plan pour les cartes et la barre latérale
          700: '#2d333b', // Couleur pour les bordures et les états au survol
        },
        cyan: {
          400: '#06b6d4', // Couleur d'accentuation (pour les éléments visuels importants)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Police moderne pour une interface épurée
      },
    },
  },
  plugins: [],
}