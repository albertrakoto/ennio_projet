import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Geopolitique = () => {
  const { globalData } = useContext(DataContext);
  
  // Récupération de la dernière analyse (le premier élément) ou initialisation à 0
  const derniereDonnee = globalData.length > 0 ? globalData[0] : { militaire: 0 };
  const donneesGraphique = [{ name: 'Puissance', value: Number(derniereDonnee.militaire) }];

  return (
    <div className="p-8 text-white">
      <h2 className="text-2xl font-bold">Géopolitique</h2>
      <div className="h-64 bg-[#0A0A0A] p-4 mt-4 rounded-xl border border-white/10">
        {globalData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={donneesGraphique}>
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip contentStyle={{ backgroundColor: '#000' }} />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="flex items-center justify-center h-full text-gray-500">
            Aucune donnée disponible pour l'affichage.
          </p>
        )}
      </div>
    </div>
  );
};

export default Geopolitique;