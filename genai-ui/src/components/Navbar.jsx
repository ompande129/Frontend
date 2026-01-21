import { useNavigate } from "react-router-dom";
import { Moon, User } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Navbar() {
  const navigate = useNavigate();

  // Check login state
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <nav className="w-full h-14 px-8 flex items-center justify-between
      bg-gradient-to-r from-gray-900 to-gray-800
      text-white shadow-md">

      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <img src={logo} alt="Logo" className="h-10 w-10" />
        <span className="text-lg font-semibold tracking-wide">
          Synth<span className="text-indigo-400">ora</span>
        </span>
      </div>

      {/* Right Side */}
      {!isLoggedIn && (
        <div className="flex items-center gap-4">

          {/* Dark mode placeholder */}
          <button className="p-2 rounded-lg opacity-60">
            <Moon size={18} />
          </button>

          {/* Login */}
          <button
            onClick={() => navigate("/login")}
            className="hover:text-indigo-400 transition"
          >
            Login
          </button>

          {/* Register */}
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-1.5 rounded-lg border border-gray-600
              hover:bg-gray-700 transition"
          >
            Register
          </button>

          {/* Profile Icon */}
          <button
            className="p-2 rounded-full bg-indigo-600"
            onClick={() => navigate("/profile")}
          >
            <User size={18} />
          </button>

        </div>
      )}
    </nav>
  );
}
