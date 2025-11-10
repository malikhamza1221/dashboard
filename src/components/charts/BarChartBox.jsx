import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { name: "Mon", uv: 300 },
  { name: "Tue", uv: 200 },
  { name: "Wed", uv: 400 },
  { name: "Thu", uv: 250 },
  { name: "Fri", uv: 370 },
];

export default function BarChartBox() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Weekly Engagement</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 10, right: 0, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12, fill: '#6B7280' }} 
            axisLine={{ stroke: '#D1D5DB' }} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#F9FAFB', borderRadius: '8px', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}
            itemStyle={{ color: '#4F46E5', fontWeight: 500 }}
          />
          <Bar dataKey="uv" fill="#6366F1" radius={[8, 8, 0, 0]} barSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
