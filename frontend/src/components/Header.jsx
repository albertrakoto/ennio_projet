// frontend/src/components/Header.jsx
export default function Header() {
  return (
    <header className="flex justify-between items-center py-4 px-8 border-b border-gray-800 bg-[#0f1115]">
      <input type="text" placeholder="Rechercher une analyse..." className="bg-[#1c1f26] text-white px-4 py-2 rounded-lg border border-gray-700 w-64" />
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-cyan-400">Notifications</button>
        <div className="w-8 h-8 rounded-full bg-cyan-500"></div>
      </div>
    </header>
  );
}