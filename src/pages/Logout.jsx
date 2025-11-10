import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout({ setIsAuthenticated }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear local + session storage
    localStorage.removeItem("authToken");
    sessionStorage.removeItem("authToken");

    // Update authentication state
    if (typeof setIsAuthenticated === "function") {
      setIsAuthenticated(false);
    }

    // Redirect after short delay
    const timer = setTimeout(() => {
      navigate("/login", { replace: true });
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate, setIsAuthenticated]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Logging out...</h2>
        <p className="text-gray-500">You are being logged out. Please wait a moment...</p>
      </div>
    </div>
  );
}
