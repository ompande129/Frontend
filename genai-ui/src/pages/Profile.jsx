import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="min-h-[calc(100vh-56px)]
                    flex items-center justify-center px-4">

      <div className="bg-white dark:bg-gray-800
                      rounded-2xl shadow-lg p-8 w-full max-w-md">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="h-20 w-20 rounded-full bg-indigo-600
                          flex items-center justify-center text-white">
            <User size={36} />
          </div>
          <h1 className="mt-4 text-2xl font-semibold">
            Om Pande
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Synthetic Data Engineer
          </p>
        </div>

        {/* Info */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <Mail size={18} />
            <span>om@example.com</span>
          </div>

          <div className="flex items-center gap-3">
            <User size={18} />
            <span>Generated Datasets: 12</span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2
                     px-4 py-2 bg-red-600 text-white
                     rounded-xl hover:bg-red-700 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
