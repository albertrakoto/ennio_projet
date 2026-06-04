// Exemple de configuration pour client.js
import axios from 'axios';

// Création d'une instance Axios avec la base URL de l'API
const api = axios.create({ baseURL: '/api' });

// Configuration des intercepteurs pour la gestion centralisée des erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Journalisation professionnelle des erreurs pour le système ENNIO
    console.error("ERREUR_SYSTEME_ENNIO :", {
      message: error.message,
      statut: error.response?.status,
      donnees: error.response?.data
    });
    
    // Rejet de la promesse pour permettre la gestion locale dans les composants
    return Promise.reject(error);
  }
);

export default api;