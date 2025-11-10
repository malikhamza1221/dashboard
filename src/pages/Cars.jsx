import { Car, Edit, Trash } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, CartesianGrid } from "recharts";
import { useState } from "react";

const initialCars = [
  { id: 1, name: "Tesla Model S", type: "Electric", price: "$95,000", status: "Available" },
  { id: 2, name: "Toyota Corolla", type: "Sedan", price: "$22,000", status: "Rented" },
  { id: 3, name: "BMW X5", type: "SUV", price: "$60,000", status: "Available" },
  { id: 4, name: "Honda Civic", type: "Electric", price: "$95,000", status: "Available" },
  { id: 5, name: "Honda City", type: "Sedan", price: "$22,000", status: "Rented" },
  { id: 6, name: "Lamborghini", type: "SUV", price: "$60,000", status: "Available" },
];

const carsDistribution = [
  { name: "Tesla Model", value: 40 },
  { name: "Toyota Corolla", value: 35 },
  { name: "Lamborghini", value: 25 },
  { name: "Honda Civic", value: 40 },
  { name: "Honda City", value: 35 },
  { name: "BMW X5", value: 25 },
];

const COLORS = ["#EF4444", "#FBBF24", "#4F46E5", "#10B981", "#F97316", "#8B5CF6"];

const salesTrend = [
  { month: "Jan", sales: 12 },
  { month: "Feb", sales: 18 },
  { month: "Mar", sales: 10 },
  { month: "Apr", sales: 15 },
  { month: "May", sales: 20 },
];

export default function Cars() {
  const [cars, setCars] = useState(initialCars);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this car?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  const handleEdit = (id) => {
    const carToEdit = cars.find((car) => car.id === id);
    const newName = prompt("Edit car name:", carToEdit.name);
    const newType = prompt("Edit car type:", carToEdit.type);
    const newPrice = prompt("Edit price:", carToEdit.price);
    const newStatus = prompt("Edit status (Available/Rented):", carToEdit.status);

    if (newName && newType && newPrice && newStatus) {
      setCars(
        cars.map((car) =>
          car.id === id
            ? { ...car, name: newName, type: newType, price: newPrice, status: newStatus }
            : car
        )
      );
    }
  };

  return (
    <main className="p-2 sm:p-4 bg-gray-50 min-h-screen">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800">
        <Car className="text-indigo-600" /> Car Inventory
      </h2>

      {/* Mobile-Responsive Table */}
      <div className="space-y-2 mb-6">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white p-3 rounded-2xl shadow-sm sm:shadow transition-shadow sm:hover:shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full">
              <span className="font-medium text-gray-700 sm:w-6">{car.id}</span>
              <span className="text-gray-800 sm:w-40">{car.name}</span>
              <span className="text-gray-600 sm:w-24">{car.type}</span>
              <span className="text-gray-800 sm:w-24">{car.price}</span>
              <span
                className={`px-2 py-1 text-xs sm:text-sm rounded-full font-medium w-max ${
                  car.status === "Available"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {car.status}
              </span>
            </div>
            <div className="flex gap-3 mt-2 sm:mt-0">
              <Edit
                size={16}
                className="text-blue-500 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleEdit(car.id)}
              />
              <Trash
                size={16}
                className="text-red-500 cursor-pointer hover:text-red-600 transition-colors"
                onClick={() => handleDelete(car.id)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Cars Distribution */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md flex flex-col items-center">
          <h2 className="text-base sm:text-lg font-semibold mb-2 text-gray-700">Cars Distribution</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={carsDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={35}
                paddingAngle={1}
                label={window.innerWidth > 640 ? ({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%` : null}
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
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Trend */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md">
          <h2 className="text-base sm:text-lg font-semibold mb-2 text-gray-700">Sales Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={salesTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={{ stroke: "#D1D5DB" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F9FAFB",
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
                itemStyle={{ color: "#4F46E5", fontWeight: 500 }}
              />
              <Line type="monotone" dataKey="sales" stroke="#4F46E5" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}
