import { useLocation, Navigate } from "react-router-dom";
import { useState } from "react";
import { Download } from "lucide-react";

export default function TextDataset() {
  const { state } = useLocation();
  const [generated, setGenerated] = useState(false);

  // Route protection
  if (!state || (!state.prompt && (!state.files || state.files.length === 0))) {
    return <Navigate to="/" replace />;
  }

  const { prompt, files } = state;

  const handleGenerate = () => {
    setGenerated(true);
  };

  const handleDownload = () => {
    alert("CSV file would be downloaded (backend required)");
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-semibold mb-2">
          Text / Tabular Dataset Generation
        </h1>
        <p className="text-gray-500 dark:text-gray-300">
          Generate synthetic structured or textual datasets
        </p>
      </div>

      {/* Summary */}
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800
                      rounded-xl shadow p-6 mb-8">
        <p className="text-sm text-gray-500 mb-1">Prompt</p>
        <p className="mb-4">{prompt || "—"}</p>

        <p className="text-sm text-gray-500 mb-1">Uploaded Files</p>
        {files.length > 0 ? (
          <ul className="list-disc list-inside text-sm">
            {files.map((file, i) => (
              <li key={i}>{file.name}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-400">No files uploaded</p>
        )}
      </div>

      {/* Generate */}
      <div className="max-w-5xl mx-auto mb-8">
        <button
          onClick={handleGenerate}
          className="px-6 py-3 bg-indigo-600 text-white
                     rounded-xl hover:bg-indigo-700 transition"
        >
          Generate Dataset
        </button>
      </div>

      {/* Output */}
      {generated && (
        <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800
                        rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Generated Dataset Preview
            </h2>

            <button
              onClick={handleDownload}
              className="flex items-center gap-2
                         px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              <Download size={16} />
              Download CSV
            </button>
          </div>

          <table className="w-full border border-gray-200 dark:border-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Text</th>
                <th className="p-2 text-left">Label</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t dark:border-gray-700">
                <td className="p-2">1</td>
                <td className="p-2">Sample synthetic text</td>
                <td className="p-2">Positive</td>
              </tr>
              <tr className="border-t dark:border-gray-700">
                <td className="p-2">2</td>
                <td className="p-2">Another generated entry</td>
                <td className="p-2">Neutral</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
