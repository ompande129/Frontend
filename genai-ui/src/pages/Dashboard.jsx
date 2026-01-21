import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-3xl font-semibold mb-2">
          Dataset Generation Dashboard
        </h1>
        <p className="text-gray-500">
          Choose the type of synthetic dataset you want to generate
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Text Dataset */}
        <div
          onClick={() => navigate("/text")}
          className="cursor-pointer bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
        >
          <div className="text-indigo-600 text-3xl mb-4">📝</div>
          <h2 className="text-xl font-semibold mb-2">
            Text Dataset Generation
          </h2>
          <p className="text-gray-500 mb-4">
            Generate synthetic text or tabular datasets using LLMs and CTGAN.
          </p>
          <ul className="text-sm text-gray-600 list-disc list-inside">
            <li>Prompt-based text generation</li>
            <li>CSV / Excel synthetic data</li>
            <li>Privacy-preserving datasets</li>
          </ul>
        </div>

        {/* Image Dataset */}
        <div
          onClick={() => navigate("/image")}
          className="cursor-pointer bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
        >
          <div className="text-indigo-600 text-3xl mb-4">🖼</div>
          <h2 className="text-xl font-semibold mb-2">
            Image Dataset Generation
          </h2>
          <p className="text-gray-500 mb-4">
            Create synthetic image datasets using Stable Diffusion.
          </p>
          <ul className="text-sm text-gray-600 list-disc list-inside">
            <li>Text-to-image generation</li>
            <li>Class-based image folders</li>
            <li>ML-ready image datasets</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
