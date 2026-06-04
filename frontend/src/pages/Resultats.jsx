import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Activity, Cpu, Trash2 } from 'lucide-react';

const Resultats = () => {
  const { globalData, addHistory, deleteSelected } = useContext(DataContext);
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [form, setForm] = useState({ nom_pays: '', pib: '', gaz: '', petrole: '', militaire: '' });

  const toggleSelection = (index) => {
    setSelectedRows(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleLancer = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyser/lda", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error("Erreur serveur");
      const data = await response.json();
      addHistory({ ...form, classe: data.classe, time: new Date().toLocaleString() });
    } catch (err) {
      alert("Erreur de connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 text-white space-y-8 max-w-6xl mx-auto">
      <form onSubmit={handleLancer} className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/10">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Activity className="text-blue-500" /> Saisie</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" required placeholder="Pays" className="w-full bg-black p-4 rounded-xl border border-white/20" value={form.nom_pays} onChange={e => setForm({...form, nom_pays: e.target.value})} />
          {['pib', 'gaz', 'petrole', 'militaire'].map((k) => (
            <input key={k} type="number" required placeholder={k} className="w-full bg-black p-4 rounded-xl border border-white/20" value={form[k]} onChange={e => setForm({...form, [k]: e.target.value})} />
          ))}
        </div>
        <button type="submit" className="mt-8 w-full p-4 rounded-xl bg-blue-600 font-bold">{loading ? "Analysant..." : "Lancer"}</button>
      </form>

      <div className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2"><Cpu className="text-purple-500" /> Historique</h2>
          <div className="flex gap-2">
            <button onClick={() => { deleteSelected(selectedRows); setSelectedRows([]); }} disabled={selectedRows.length === 0} className="bg-red-600 px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50">
              <Trash2 size={18} /> Supprimer ({selectedRows.length})
            </button>
          </div>
        </div>
        
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-white/10">
              <th></th><th>Date</th><th>Pays</th><th>Classe</th>
            </tr>
          </thead>
          <tbody>
            {globalData.map((item, i) => (
              <tr key={i} className="border-b border-white/5">
                <td><input type="checkbox" checked={selectedRows.includes(i)} onChange={() => toggleSelection(i)} /></td>
                <td className="py-4">{item.time}</td>
                <td>{item.nom_pays}</td>
                <td className="text-blue-400 font-bold">{item.classe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Resultats;