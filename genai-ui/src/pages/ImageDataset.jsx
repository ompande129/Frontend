import { useLocation, Navigate } from "react-router-dom";
import { useState } from "react";
import { Download } from "lucide-react";

export default function ImageDataset() {
  const { state } = useLocation();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Route protection
  if (!state || (!state.prompt && (!state.files || state.files.length === 0))) {
    return <Navigate to="/" replace />;
  }

  const { prompt } = state;

  const handleGenerate = () => {
    setLoading(true);

    setTimeout(() => {
      setImages([
        "https://picsum.photos/300/200?1",
        "https://picsum.photos/300/200?2",
        "https://picsum.photos/300/200?3",
        "https://picsum.photos/300/200?4",
        "https://picsum.photos/300/200?5",
        "https://picsum.photos/300/200?6",
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-semibold mb-2">
          Image Dataset Generation
        </h1>
        <p className="text-gray-500 dark:text-gray-300">
          Generate synthetic images using Stable Diffusion
        </p>
      </div>

      {/* Prompt */}
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800
                      rounded-xl shadow p-6 mb-8">
        <p className="text-sm text-gray-500 mb-1">Prompt</p>
        <p>{prompt}</p>
      </div>

      {/* Generate */}
      <div className="max-w-6xl mx-auto mb-8">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-6 py-3 bg-indigo-600 text-white
                     rounded-xl hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate Images"}
        </button>
      </div>

      {/* Images */}
      {images.length > 0 && (
        <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800
                        rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Generated Images
            </h2>

            <button
              className="flex items-center gap-2
                         px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              <Download size={16} />
              Download ZIP
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="Generated"
                className="rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
