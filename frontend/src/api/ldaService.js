import axios from 'axios';

// URL de base de votre serveur FastAPI
const API_URL = 'http://localhost:8000'; 

/**
 * Fonction pour récupérer les résultats de l'analyse LDA depuis le backend
 */
export const obtenirAnalyseLDA = async () => {
  try {
    const reponse = await axios.get(`${API_URL}/analyser/lda`); 
    return reponse.data;
  } catch (erreur) {
    console.error("Erreur lors de la récupération des données :", erreur);
    throw erreur;
  }
};