import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Energie = () => {
  const { globalData } = useContext(DataContext);

  // Raisintsika ny analyse farany indrindra (ny item voalohany ao amin'ny lisitra)
  const lastData = globalData.length > 0 ? globalData[0] : null;

  if (!lastData) {
    return <div className="p-8 text-white">Mbola tsy misy analyse natao...</div>;
  }

  const data = [
    { name: 'PIB', val: lastData.pib },
    { name: 'Gaz', val: lastData.gaz },
    { name: 'Petrole', val: lastData.petrole },
  ];

  return (
    <div className="p-8 text-white">
      <h2 className="text-2xl font-bold">Analyse Énergétique</h2>
      <div className="h-[300px] w-full bg-[#0A0A0A] mt-6 p-4 rounded-3xl border border-white/10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip contentStyle={{ backgroundColor: '#000' }} />
            <Bar dataKey="val" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Energie;