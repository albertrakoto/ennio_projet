import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { DataProvider } from './context/DataContext';

// Import ireo pejy rehetra
import Dashboard from './pages/Dashboard';
import Resultats from './pages/Resultats';
import Energie from './pages/Energie';
import AnalyseLDA from './pages/AnalyseLDA';
import Geopolitique from './pages/Geopolitique';

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <div className="flex min-h-screen bg-[#050505] text-white">
          {/* Sidebar Navigation */}
          <nav className="w-64 border-r border-white/10 p-6">
            <h1 className="text-xl font-bold mb-8 text-blue-500">ENNIO SYSTEM</h1>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-blue-400">Dashboard</Link></li>
              <li><Link to="/resultats" className="hover:text-blue-400">Analysis Input</Link></li>
              <li><Link to="/energie" className="hover:text-blue-400">Énergie</Link></li>
              <li><Link to="/lda" className="hover:text-blue-400">Analyse LDA</Link></li>
              <li><Link to="/geopolitique" className="hover:text-blue-400">Géopolitique</Link></li>
            </ul>
          </nav>

          {/* Main Content Area */}
          <main className="flex-1 p-8 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/resultats" element={<Resultats />} />
              <Route path="/energie" element={<Energie />} />
              <Route path="/lda" element={<AnalyseLDA />} />
              <Route path="/geopolitique" element={<Geopolitique />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;