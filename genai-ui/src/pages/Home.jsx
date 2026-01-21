import { Send, Paperclip, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [files, setFiles] = useState([]);

  // Handle multiple file selection
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  // Remove a single file
  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGenerate = () => {
    console.log("Prompt:", prompt);
    console.log("Files:", files);
  };

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-56px)] bg-gray-50">

      {/* Heading */}
      <h1 className="text-3xl font-semibold mb-6">
        ✨ Where should we start?
      </h1>

      {/* Input Container */}
      <div className="w-[640px] bg-white p-3 rounded-2xl shadow-lg
                      flex items-center gap-3">

        {/* Text Prompt */}
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Gen-AI to generate a dataset..."
          className="flex-1 outline-none bg-transparent text-gray-700"
        />

        {/* File Upload (Multiple) */}
        <label
          className="cursor-pointer text-gray-500 hover:text-indigo-600"
          title="Upload CSV or Excel files"
        >
          <Paperclip size={20} />
          <input
            type="file"
            accept=".csv,.xlsx"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="p-3 bg-indigo-600 text-white rounded-xl
                     hover:bg-indigo-700 transition"
          title="Generate dataset"
        >
          <Send size={20} />
        </button>

      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="mt-4 w-[640px] bg-white rounded-xl shadow p-3">
          <p className="text-sm text-gray-600 mb-2">
            📂 Selected files
          </p>

          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between
                           text-sm bg-gray-50 px-3 py-2 rounded-lg"
              >
                <span className="text-gray-700 truncate max-w-[520px]">
                  {file.name}
                </span>

                <button
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700"
                  title="Remove file"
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
