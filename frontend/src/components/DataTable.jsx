// frontend/src/components/DataTable.jsx
export default function DataTable({ data }) {
  return (
    <div className="bg-[#1c1f26] p-6 rounded-2xl border border-gray-800">
      <h2 className="font-semibold mb-4">Recent Transactions</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 text-sm">
            <th className="pb-4">ID</th>
            <th className="pb-4">Status</th>
            <th className="pb-4">Date</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {data?.map((row) => (
            <tr key={row.id} className="border-t border-gray-800">
              <td className="py-3">{row.id}</td>
              <td className="text-cyan-400">{row.status}</td>
              <td className="py-3">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}