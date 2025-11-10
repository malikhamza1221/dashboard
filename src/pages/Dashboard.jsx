import { Bell } from "lucide-react";
import StatsCard from "../components/StatsCard";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  CartesianGrid,
  Legend,
} from "recharts";

// Sample data
const stats = [
  { title: "Total Users", value: "3,214", change: 12 },
  { title: "New Orders", value: "394", change: -2 },
  { title: "Avg Revenue", value: "$12,086", change: 8 },
  { title: "Active Sessions", value: "829", change: 5 },
];

const kpis = [
  { title: "Server Uptime", value: 95 },
  { title: "Conversion Rate", value: 68 },
  { title: "Customer Satisfaction", value: 82 },
  { title: "Tasks Completed", value: 74 },
];

const carsDistribution = [
  { name: "Available", value: 12 },
  { name: "Rented", value: 5 },
  { name: "Maintenance", value: 3 },
];

const COLORS = ["#EF4444", "#FBBF24", "#4F46E5"]; // Red, Yellow, Blue

const salesOverview = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4000 },
  { month: "May", sales: 6000 },
];

export default function Dashboard() {
  return (
    <main className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-600 flex items-center gap-2 mb-3 sm:mb-0">
          <Bell className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" /> Dashboard
        </h1>
        <div className="relative">
          <Bell className="text-gray-600 w-6 h-6 cursor-pointer" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {stats.map((s, i) => (
          <StatsCard key={i} {...s} />
        ))}
      </div>

      {/* KPI Mini Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {kpis.map((kpi, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">{kpi.title}</span>
              <span className="text-sm font-semibold text-gray-800">{kpi.value}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 rounded-full bg-indigo-500"
                style={{ width: `${kpi.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6 sm:mb-8">
        {/* Cars Distribution */}
        <div className="flex-1 bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-700 text-center">Cars Distribution</h2>
          <ResponsiveContainer width="100%" height={250} minHeight={250}>
            <PieChart>
              <Pie
                data={carsDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                paddingAngle={4}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {carsDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value} cars`, "Count"]}
                contentStyle={{
                  backgroundColor: "#F9FAFB",
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => <span className="text-gray-700 font-medium">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Overview */}
        <div className="flex-1 bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-700 text-center">Sales Overview</h2>
          <ResponsiveContainer width="100%" height={250} minHeight={250}>
            <LineChart
              data={salesOverview}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#6B7280" }}
                axisLine={{ stroke: "#D1D5DB" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F9FAFB",
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
                itemStyle={{ color: "#4F46E5", fontWeight: 500 }}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#4F46E5"
                strokeWidth={3}
                dot={{ r: 5, stroke: "#4F46E5", strokeWidth: 2 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}
