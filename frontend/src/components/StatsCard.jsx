// frontend/src/components/StatsCard.jsx
export default function StatsCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-[#1c1f26] p-6 rounded-2xl border border-gray-800 hover:border-cyan-500 transition-all">
      <div className="flex justify-between items-start mb-4">
        <p className="text-gray-400 text-xs uppercase">{title}</p>
        {Icon && <Icon className="w-5 h-5 text-cyan-400" />}
      </div>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}