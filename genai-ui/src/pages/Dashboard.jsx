import { useLocation } from "react-router-dom";

export default function Dashboard() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No dataset selected.</p>
      </div>
    );
  }

  const { type, prompt, files } = state;

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">
          Dataset Generation Dashboard
        </h1>

        <div className="bg-white rounded-2xl shadow p-6 space-y-3">
          <p><strong>Dataset Type:</strong> {type}</p>
          <p><strong>Prompt:</strong> {prompt || "—"}</p>
          <p><strong>Files Uploaded:</strong> {files?.length || 0}</p>
        </div>
      </div>
    </div>
  );
}
