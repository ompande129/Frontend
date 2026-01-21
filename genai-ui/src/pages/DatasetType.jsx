import { FileText, Table, Image } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function DatasetType() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // data passed from Home (prompt + files)
  const prompt = state?.prompt || "";
  const files = state?.files || [];

  const cardClass =
    "cursor-pointer rounded-2xl border p-6 shadow-sm hover:shadow-md transition bg-white";

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
      <div className="max-w-5xl w-full px-6">
        {/* Title */}
        <h1 className="text-3xl font-semibold text-center mb-2">
          Choose Dataset Type
        </h1>
        <p className="text-gray-500 text-center mb-10">
          Select how you want to generate your synthetic dataset
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Text Dataset */}
          <div
            className={cardClass}
            onClick={() =>
              navigate("/dashboard", {
                state: { type: "text", prompt, files },
              })
            }
          >
            <FileText className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Text Dataset</h3>
            <p className="text-sm text-gray-500">
              Prompt-based text generation using LLMs (LLaMA).
            </p>
          </div>

          {/* Tabular Dataset */}
          <div
            className={cardClass}
            onClick={() =>
              navigate("/dashboard", {
                state: { type: "tabular", prompt, files },
              })
            }
          >
            <Table className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Tabular Dataset</h3>
            <p className="text-sm text-gray-500">
              Synthetic CSV / Excel generation using CTGAN.
            </p>
          </div>

          {/* Image Dataset */}
          <div
            className={cardClass}
            onClick={() =>
              navigate("/dashboard", {
                state: { type: "image", prompt, files },
              })
            }
          >
            <Image className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Image Dataset</h3>
            <p className="text-sm text-gray-500">
              Prompt-based image generation using Stable Diffusion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
