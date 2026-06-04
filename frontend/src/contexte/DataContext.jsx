import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // 1. Initialisation de l'état en lisant les données dans le localStorage
  const [globalData, setGlobalData] = useState(() => {
    try {
      const donneesSauvegardees = localStorage.getItem('ennio_system_data');
      return donneesSauvegardees ? JSON.parse(donneesSauvegardees) : [];
    } catch (erreur) {
      console.error("Erreur lors de la lecture des données dans le localStorage :", erreur);
      return [];
    }
  });

  // 2. Sauvegarde automatique dans le localStorage à chaque modification de globalData
  useEffect(() => {
    localStorage.setItem('ennio_system_data', JSON.stringify(globalData));
  }, [globalData]);

  // 3. Fonction pour ajouter une nouvelle donnée à l'historique
  const addHistory = (nouvelleDonnee) => {
    setGlobalData((prev) => [
      { ...nouvelleDonnee, id: Date.now(), time: new Date().toLocaleString() }, 
      ...prev
    ]);
  };

  // 4. Fonction pour supprimer tout l'historique
  const clearHistory = () => {
    setGlobalData([]);
    localStorage.removeItem('ennio_system_data');
  };

  // 5. Fonction pour supprimer uniquement les éléments sélectionnés (Index)
  const deleteSelected = (indices) => {
    setGlobalData((prev) => prev.filter((_, i) => !indices.includes(i)));
  };

  return (
    <DataContext.Provider value={{ globalData, addHistory, clearHistory, deleteSelected }}>
      {children}
    </DataContext.Provider>
  );
};