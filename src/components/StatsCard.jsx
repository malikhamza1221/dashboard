export default function StatsCard({ title, value, change }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-center">
        <span className="text-gray-500 text-sm">{title}</span>
        <span
          className={`text-sm font-medium ${
            change > 0
              ? "text-green-600"
              : change < 0
              ? "text-red-600"
              : "text-gray-400"
          }`}
        >
          {change > 0
            ? `+${change}%`
            : change < 0
            ? `${change}%`
            : `${change}%`}
        </span>
      </div>
      <span className="text-2xl font-semibold text-gray-800">{value}</span>
    </div>
  );
}
