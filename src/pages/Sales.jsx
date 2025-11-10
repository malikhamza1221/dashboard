import { TrendingUp, DollarSign } from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
    LineChart, 
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// KPI Cards Data
const kpis = [
  { title: "Total Revenue", value: "$40,400", icon: <DollarSign className="text-indigo-600" /> },
  { title: "Avg Order Value", value: "$320", icon: <TrendingUp className="text-green-600" /> },
  { title: "Conversion Ratio", value: "68%", icon: <TrendingUp className="text-yellow-600" /> },
  { title: "Growth Sales", value: "+7.2%", icon: <DollarSign className="text-pink-600" /> },
];

// Sales Overview Data (numeric values!)
const salesOverview = [
  { month: "Jan", sales: 12400 },
  { month: "Feb", sales: 14200 },
  { month: "Mar", sales: 13800 },
  { month: "Apr", sales: 16000 },
  { month: "May", sales: 15000 },
];

// Sales by Category
const salesByCategory = [
  { name: "Electronics", value: 40 },
  { name: "Clothing", value: 30 },
  { name: "Furniture", value: 20 },
  { name: "Other", value: 10 },
];
const COLORS = ["#4F46E5", "#6366F1", "#A5B4FC", "#FBBF24"];

// Daily Sales Trend
const dailySalesTrend = [
  { day: "Mon", sales: 400 },
  { day: "Tue", sales: 300 },
  { day: "Wed", sales: 500 },
  { day: "Thu", sales: 450 },
  { day: "Fri", sales: 600 },
  { day: "Sat", sales: 350 },
  { day: "Sun", sales: 400 },
];

export default function SalesPage() {
  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      {/* Page Heading */}
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
        <TrendingUp className="text-indigo-600" /> Sales Dashboard
      </h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center"
          >
            <div className="mb-2">{kpi.icon}</div>
            <span className="text-sm text-gray-500">{kpi.title}</span>
            <span className="text-xl font-semibold text-gray-800">{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Sales Overview Chart (Bar + Line) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">Sales Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={salesOverview} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
            <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Bar dataKey="sales" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={20} />
            <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Two Charts Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Category */}
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={salesByCategory}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {salesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Sales Trend */}
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Daily Sales Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dailySalesTrend} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={{ stroke: "#D1D5DB" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}
