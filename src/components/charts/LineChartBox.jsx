import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { name: "Jan", uv: 200 },
  { name: "Feb", uv: 300 },
  { name: "Mar", uv: 250 },
  { name: "Apr", uv: 400 },
  { name: "May", uv: 380 },
];

export default function LineChartBox() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Monthly Growth</h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 10, right: 0, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12, fill: '#6B7280' }} 
            axisLine={{ stroke: '#D1D5DB' }} 
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#F9FAFB',
              borderRadius: '8px',
              border: 'none',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            }}
            itemStyle={{ color: '#8B5CF6', fontWeight: 500 }}
          />
          <Line 
            type="monotone" 
            dataKey="uv" 
            stroke="#8B5CF6" 
            strokeWidth={3} 
            dot={{ r: 4, stroke: '#8B5CF6', strokeWidth: 2, fill: 'white' }} 
            activeDot={{ r: 6 }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
