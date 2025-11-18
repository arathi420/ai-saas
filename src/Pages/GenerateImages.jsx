// ImageGenerator.jsx
import { useState } from "react";
import { PhotoIcon, HashtagIcon } from "@heroicons/react/24/outline";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("Realistic");
  const [isPublic, setIsPublic] = useState(false);

  const styles = ["Realistic", "Cartoon", "Ghibli Style", "Anime style", "cartoon style","Fantasy style","relastic style", "3D style"];

  const handleGenerate = () => {
    console.log("Generate image:", { prompt, selectedStyle, isPublic });
  };

  const handleAddVariation = () => {
    console.log("Add variation:", { prompt, selectedStyle, isPublic });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Panel */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <PhotoIcon className="w-5 h-5 text-purple-500" />
            AI Image Generator
          </h2>

          {/* Prompt */}
          <label className="block text-gray-600 text-sm mb-2">Describe your image</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to generate..."
            rows={3}
            className="w-full border rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          {/* Styles */}
          <label className="block text-gray-600 text-sm mb-2">Style</label>
          <div className="flex flex-wrap gap-2 mb-4">
            {styles.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedStyle(s)}
                className={`px-3 py-1 rounded-full border text-sm transition ${
                  selectedStyle === s
                    ? "bg-purple-100 border-purple-400 text-purple-700"
                    : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Make Public Checkbox */}
          <div className="flex items-center gap-2 mb-4">
            <input
              id="publicCheck"
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
            />
            <label htmlFor="publicCheck" className="text-sm text-gray-700">
              Make this image public
            </label>
          </div>
             
          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium py-2 rounded-lg transition hover:opacity-95 mb-3"
          >
            <PhotoIcon className="w-4 h-4" />
            Generate image
          </button>

          
        </div>

        {/* Right Panel */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <HashtagIcon className="w-5 h-5 text-purple-500" />
            Generated images
          </h2>

          <PhotoIcon className="w-14 h-14 text-gray-300 mb-4" />
          <p className="text-gray-500">
            Enter a prompt and click{" "}
            <span className="font-medium">"Generate image"</span> to see results here
          </p>
        </div>
      </div>
    </div>
  );
}
