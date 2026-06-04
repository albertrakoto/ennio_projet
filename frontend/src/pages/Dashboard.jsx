import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { globalData } = useContext(DataContext); // globalData izao dia Array []
  
  // Maka ny data farany ho an'ny grafika (raha misy)
  const latestData = globalData.length > 0 ? globalData[0] : null;

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 font-sans">
      
      {/* HEADER: KPI Cards (mampiasa ny data farany) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[
          { label: 'PIB', val: latestData?.pib || 0 },
          { label: 'Gaz', val: latestData?.gaz || 0 },
          { label: 'Petrole', val: latestData?.petrole || 0 },
          { label: 'Militaire', val: latestData?.militaire || 0 }
        ].map((item, i) => (
          <div key={i} className="bg-[#0A0A0A] border border-white/10 p-6 rounded-3xl">
            <h3 className="text-gray-400 text-sm">{item.label}</h3>
            <p className="text-2xl font-bold mt-2 text-blue-400">{item.val}</p>
          </div>
        ))}
      </div>

      {/* MAIN SECTION: Charts & Statut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#0A0A0A] border border-white/10 p-8 rounded-3xl">
          <h2 className="text-xl font-semibold mb-4">Analyse LDA Projection</h2>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <XAxis type="number" dataKey="pib" name="PIB" stroke="#666" />
                <YAxis type="number" dataKey="militaire" name="Militaire" stroke="#666" />
                <ZAxis type="number" range={[100, 500]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={globalData} fill="#3b82f6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 p-8 rounded-3xl">
          <h2 className="text-xl font-semibold mb-4">Statut Vao Haingana</h2>
          <div className="flex flex-col items-center justify-center h-[300px]">
            <div className={`text-5xl font-black ${latestData?.classe ? 'text-blue-500' : 'text-gray-500'}`}>
                {latestData?.classe || "N/A"}
            </div>
            <p className="text-gray-400 mt-4">Classement Actuel</p>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: History Table (History List feno) */}
      <div className="mt-6 bg-[#0A0A0A] border border-white/10 p-8 rounded-3xl">
        <h2 className="text-xl font-semibold mb-4">Tantaran'ny Analyse (History)</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-white/10">
              <th className="pb-4">Fotoana</th>
              <th className="pb-4">PIB</th>
              <th className="pb-4">Militaire</th>
              <th className="pb-4">Statut</th>
            </tr>
          </thead>
          <tbody>
            {globalData.map((item, index) => (
              <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-4 text-gray-400">{item.time}</td>
                <td className="py-4">{item.pib}</td>
                <td className="py-4">{item.militaire}</td>
                <td className={`py-4 font-bold ${item.classe === 'Classe A' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {item.classe}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;