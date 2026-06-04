import React from 'react';
import { LayoutDashboard, BarChart3, Globe, Zap, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#0f1115] border-r border-white/5 p-8 flex flex-col justify-between sticky top-0">
      <div className="flex flex-col gap-10">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">ENNIO SYSTEM</h1>
        <nav className="flex flex-col gap-6 text-gray-400">
          <a href="#" className="flex items-center gap-3 text-white transition hover:text-blue-400"><LayoutDashboard size={20}/> Dashboard</a>
          <a href="#" className="flex items-center gap-3 transition hover:text-blue-400"><BarChart3 size={20}/> Analyse LDA</a>
          <a href="#" className="flex items-center gap-3 transition hover:text-blue-400"><Globe size={20}/> Géopolitique</a>
          <a href="#" className="flex items-center gap-3 transition hover:text-blue-400"><Zap size={20}/> Énergie</a>
        </nav>
      </div>
      <div className="text-gray-600 text-xs">© 2026 Master Project</div>
    </aside>
  );
}