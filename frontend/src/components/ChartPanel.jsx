// frontend/src/components/ChartPanel.jsx
export default function ChartPanel({ title, children }) {
  return (
    <div className="bg-[#1c1f26] p-6 rounded-2xl border border-gray-800 h-96">
      <h2 className="font-semibold text-lg mb-6">{title}</h2>
      {children}
    </div>
  );
}