import { useState } from "react";
import { Bell, LayoutDashboard, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar({ pageTitle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Overview", path: "/" },
    { name: "Cars", path: "/cars" },
    { name: "Users", path: "/users" },
    { name: "Sales", path: "/sales" },
    { name: "Orders", path: "/orders" },
    { name: "Blog", path: "/blogs" },
    { name: "Logout", path: "/logout" },
  ];

  return (
    <header className="flex justify-between items-center bg-white/95 backdrop-blur-md p-4 shadow-lg transition-shadow duration-300 border-b border-b-blue-300 relative">
      <h1 className="text-xl font-extrabold flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-700 text-transparent bg-clip-text drop-shadow-md transition-all duration-300 hover:scale-105">
        <LayoutDashboard className="w-6 h-6 text-blue-500" />
        {pageTitle}
      </h1>

      <div className="flex items-center gap-4">
        <Bell className="text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors duration-200" size={20} />
        <div className="w-10 h-10 rounded-full shadow-md overflow-hidden">
          <img src="Hamza.jpg" alt="Profile" className="w-full h-full object-cover" />
        </div>

        <button
          className="sm:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="sm:hidden absolute top-full right-4 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
          <ul className="flex flex-col gap-2 p-4">
            {menuItems.map((item) => (
              <li key={item.name} className="hover:bg-gray-100 rounded-md p-2 transition-colors">
                <Link
                  to={item.path}
                  className="block text-gray-700 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
