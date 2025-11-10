import { ClipboardList, CheckCircle, XCircle } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

// KPI Data
const kpis = [
  { title: "Total Orders", value: 120, color: "bg-indigo-50", iconColor: "text-indigo-600" },
  { title: "Pending Orders", value: 25, color: "bg-yellow-50", iconColor: "text-yellow-500" },
  { title: "Completed Orders", value: 85, color: "bg-green-50", iconColor: "text-green-600" },
  { title: "Total Revenue", value: "$12,400", color: "bg-pink-50", iconColor: "text-pink-600" },
];

// Sample Orders
let orders = Array.from({ length: 30 }, (_, i) => {
  const statuses = ["Delivered", "Pending", "Cancelled"];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  return {
    id: `#${1000 + i + 1}`,
    customer: `Customer ${i + 1}`,
    amount: `$${(Math.random() * 200 + 20).toFixed(2)}`,
    status,
  };
});
orders = orders.sort((a, b) => (a.status === "Delivered" && b.status !== "Delivered" ? -1 : 1));

// Daily Orders Chart
const dailyOrders = [
  { day: "Mon", orders: 12 },
  { day: "Tue", orders: 15 },
  { day: "Wed", orders: 8 },
  { day: "Thu", orders: 20 },
  { day: "Fri", orders: 18 },
  { day: "Sat", orders: 10 },
  { day: "Sun", orders: 14 },
];

export default function OrdersPage() {
  return (
    <main className="p-2 sm:p-6 bg-gray-50 min-h-screen">
      {/* Heading */}
      <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
        <ClipboardList className="text-indigo-600" /> Orders Dashboard
      </h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
        {kpis.map((kpi, i) => (
          <div
            key={i}
            className={`rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center ${kpi.color}`}
          >
            <ClipboardList className={`${kpi.iconColor} mb-2`} />
            <span className="text-sm sm:text-base text-gray-500">{kpi.title}</span>
            <span className="text-lg sm:text-xl font-semibold text-gray-800">{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Orders Table - Mobile Responsive Cards */}
      <div className="space-y-3 mb-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full">
              <span className="font-medium text-gray-700 sm:w-16">{order.id}</span>
              <span className="text-gray-800 sm:w-40">{order.customer}</span>
              <span className="text-gray-600 sm:w-32">{order.amount}</span>
              <span className="flex items-center gap-1 w-max text-xs sm:text-sm font-medium">
                {order.status === "Delivered" && <CheckCircle className="text-green-600" size={14} />}
                {order.status === "Pending" && <ClipboardList className="text-yellow-600" size={14} />}
                {order.status === "Cancelled" && <XCircle className="text-red-600" size={14} />}
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Orders Chart */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
        <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-700">Daily Orders</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyOrders} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={{ stroke: "#D1D5DB" }} />
            <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#F9FAFB",
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              }}
            />
            <Line type="monotone" dataKey="orders" stroke="#4F46E5" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}
