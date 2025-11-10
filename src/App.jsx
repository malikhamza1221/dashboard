import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Users from "./pages/Users";
import Sales from "./pages/Sales";
import Orders from "./pages/Orders";
import Blogs from "./pages/Blogs";
import Logout from "./pages/Logout";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<><Navbar pageTitle="Overview" /><Dashboard /></>} />
            <Route path="/cars" element={<><Navbar pageTitle="Cars" /><Cars /></>} />
            <Route path="/users" element={<><Navbar pageTitle="Users" /><Users /></>} />
            <Route path="/sales" element={<><Navbar pageTitle="Sales" /><Sales /></>} />
            <Route path="/orders" element={<><Navbar pageTitle="Orders" /><Orders /></>} />
            <Route path="/blogs" element={<><Navbar pageTitle="Blogs" /><Blogs /></>} />
            <Route path="/logout" element={<><Navbar pageTitle="Logout" /><Logout /></>} />
            <Route path="/login" element={<><Navbar pageTitle="Login" /><Login /></>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
