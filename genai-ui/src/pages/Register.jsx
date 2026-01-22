import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = () => {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
                 bg-gray-50 dark:bg-gray-900 px-4"
    >
      <div
        className="w-full max-w-md
                   bg-white dark:bg-gray-800
                   rounded-2xl shadow-lg p-8"
      >
        {/* Title */}
        <h2
          className="text-2xl font-semibold text-center mb-2
                     text-gray-900 dark:text-white"
        >
          Create your account
        </h2>

        <p
          className="text-sm text-gray-500 dark:text-gray-400
                     text-center mb-6"
        >
          Join Synthora to generate synthetic datasets
        </p>

        {/* Email */}
        <div className="mb-4">
          <label
            className="block text-sm font-medium mb-1
                       text-gray-700 dark:text-gray-300"
          >
            Email address
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-lg
                       bg-white dark:bg-gray-700
                       border border-gray-300 dark:border-gray-600
                       text-gray-900 dark:text-white
                       placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label
            className="block text-sm font-medium mb-1
                       text-gray-700 dark:text-gray-300"
          >
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-2 rounded-lg
                       bg-white dark:bg-gray-700
                       border border-gray-300 dark:border-gray-600
                       text-gray-900 dark:text-white
                       placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label
            className="block text-sm font-medium mb-1
                       text-gray-700 dark:text-gray-300"
          >
            Confirm password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-2 rounded-lg
                       bg-white dark:bg-gray-700
                       border border-gray-300 dark:border-gray-600
                       text-gray-900 dark:text-white
                       placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Register Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg
                     hover:bg-indigo-700 transition"
        >
          Register
        </button>

        {/* Footer */}
        <div
          className="mt-4 text-center text-sm
                     text-gray-500 dark:text-gray-400"
        >
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-indigo-600 hover:underline"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
