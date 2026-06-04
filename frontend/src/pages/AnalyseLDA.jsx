import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const AnalyseLDA = () => {
  const { globalData } = useContext(DataContext);
  
  // Récupération de la dernière analyse effectuée (le premier élément de la liste)
  const derniereAnalyse = globalData.length > 0 ? globalData[0] : null;

  return (
    <div className="p-8 text-white">
      <h2 className="text-2xl font-bold mb-6">Analyse LDA</h2>
      <div className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/10">
        <p className="text-gray-400 mb-2">Résultat le plus récent :</p>
        <p className="text-4xl font-bold text-blue-500">
          {derniereAnalyse ? `Classe : ${derniereAnalyse.classe}` : "En attente d'analyse..."}
        </p>
      </div>
    </div>
  );
};

export default AnalyseLDA;