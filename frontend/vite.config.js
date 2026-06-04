import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration de Vite pour le projet
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Port utilisé pour le serveur de développement React
    proxy: {
      // Proxy pour connecter le Frontend (5173) au Backend FastAPI (8000)
      // Cela permet d'éviter les erreurs CORS en redirigeant les requêtes commençant par /api
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '') // Optionnel : retire /api avant d'envoyer au backend
      }
    }
  }
})