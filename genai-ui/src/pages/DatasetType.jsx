import { useLocation, Navigate, useNavigate } from "react-router-dom";

export default function DatasetType() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen px-6 py-10">
      <h1 className="text-3xl font-semibold mb-10 text-center">
        Choose Dataset Type
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div
          onClick={() => navigate("/text-dataset", { state })}
          className="bg-white dark:bg-gray-800
                     p-6 rounded-2xl shadow hover:shadow-lg cursor-pointer"
        >
          📝 Text / Tabular Dataset
        </div>

        <div
          onClick={() => navigate("/image-dataset", { state })}
          className="bg-white dark:bg-gray-800
                     p-6 rounded-2xl shadow hover:shadow-lg cursor-pointer"
        >
          🖼 Image Dataset
        </div>
      </div>
    </div>
  );
}
