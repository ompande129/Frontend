import { useNavigate } from "react-router-dom";
import { Moon, Sun, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import logo from "../assets/logo.svg";

export default function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="w-full h-14 px-8 flex items-center justify-between
      bg-gradient-to-r from-gray-900 to-gray-800
      dark:from-gray-950 dark:to-gray-900
      text-white shadow-md">

      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <img src={logo} alt="Logo" className="h-10 w-10" />
        <span className="text-lg font-semibold">
          Synth<span className="text-indigo-400">ora</span>
        </span>
      </div>

      <div className="flex items-center gap-4 relative">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-white/10"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {!isLoggedIn ? (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button
              onClick={() => navigate("/register")}
              className="px-4 py-1.5 border rounded-lg"
            >
              Register
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full bg-indigo-600"
            >
              <User size={18} />
            </button>

            {open && (
              <div className="absolute right-0 top-14 w-40
                bg-white dark:bg-gray-800
                text-gray-800 dark:text-gray-100
                rounded-xl shadow-lg overflow-hidden">

                <button
                  onClick={() => navigate("/profile")}
                  className="w-full px-4 py-2 text-left
                             hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left flex items-center gap-2
                             hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
}
