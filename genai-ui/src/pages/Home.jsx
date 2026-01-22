import { Send, Paperclip, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGenerate = () => {
    if (!prompt && files.length === 0) {
      alert("Please enter a prompt or upload a file");
      return;
    }

    navigate("/dataset-type", { state: { prompt, files } });
  };

  return (
    <div
      className="flex flex-col items-center justify-center
                 h-[calc(100vh-56px)]
                 bg-gray-50 dark:bg-gray-900 px-4"
    >
      <h1 className="text-3xl font-semibold mb-2
                     text-gray-900 dark:text-gray-100">
        Ask Gen-AI to generate a dataset
      </h1>

      <p className="text-gray-500 dark:text-gray-300 mb-6">
        Create synthetic text, tabular, or image datasets
      </p>

      {/* Input box */}
      <div
        className="w-full max-w-2xl
                   bg-white dark:bg-gray-800
                   p-3 rounded-2xl shadow-lg
                   flex items-center gap-3"
      >
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the dataset you want..."
          className="flex-1 bg-transparent outline-none
                     text-gray-900 dark:text-gray-100
                     placeholder-gray-400"
        />

        {/* File upload */}
        <label className="cursor-pointer text-gray-500 hover:text-indigo-600">
          <Paperclip size={20} />
          <input
            type="file"
            multiple
            accept=".csv,.xlsx"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        {/* Generate */}
        <button
          onClick={handleGenerate}
          disabled={!prompt && files.length === 0}
          className="p-3 bg-indigo-600 text-white rounded-xl
                     hover:bg-indigo-700 transition
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={20} />
        </button>
      </div>

      {/* Uploaded files */}
      {files.length > 0 && (
        <div
          className="mt-4 w-full max-w-2xl
                     bg-white dark:bg-gray-800
                     rounded-xl shadow p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">
            Uploaded files
          </p>

          <div className="space-y-2">
            {files.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between
                           bg-gray-50 dark:bg-gray-700
                           px-3 py-2 rounded-lg"
              >
                <span className="truncate text-sm">{file.name}</span>

                <button
                  onClick={() => removeFile(i)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
