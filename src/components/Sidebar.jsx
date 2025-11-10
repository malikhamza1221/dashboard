import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Users,
  ShoppingBag,
  ClipboardList,
  FileText,
} from "lucide-react";
import { LogOut } from "lucide-react"; // Logout icon

const menu = [
  { name: "Overview", path: "/", icon: <LayoutDashboard size={20} /> },
  { name: "Cars", path: "/cars", icon: <Car size={20} /> },
  { name: "Users", path: "/users", icon: <Users size={20} /> },
  { name: "Sales", path: "/sales", icon: <ShoppingBag size={20} /> },
  { name: "Orders", path: "/orders", icon: <ClipboardList size={20} /> },
  { name: "Blogs", path: "/blogs", icon: <FileText size={20} /> },
  { name: "Logout", path: "/logout", icon: <LogOut size={20} /> }, // added logout
];

export default function Sidebar() {
  return (
    <aside className="hidden sm:flex bg-white w-64 min-h-screen flex-col p-6 shadow-2xl border-r border-r-blue-300 sticky top-0 transition-all duration-300">
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 mb-10">
        <LayoutDashboard size={28} className="text-indigo-600" />
        <span className="text-2xl font-extrabold bg-linear-to-r from-blue-500 to-blue-700 text-transparent bg-clip-text drop-shadow-md">
          MyDashboard
        </span>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 flex flex-col gap-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer
              ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-semibold shadow-md"
                  : "text-gray-700 hover:bg-gray-100 hover:text-indigo-600 font-semibold"
              }`
            }
          >
            {item.icon}
            <span className="hidden sm:block text-md">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* User / Profile Footer */}
      <div className="mt-auto pt-6 border-t border-gray-200 flex items-center gap-3">
        <div className="w-10 h-10 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-base">
          H
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">Hamza</p>
          <p className="text-xs text-gray-500">Admin</p>
        </div>
      </div>
    </aside>
  );
}
