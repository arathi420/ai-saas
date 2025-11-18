// BlogTitleGenerator.jsx
import { useState } from "react";
import { SparklesIcon, HashtagIcon } from "@heroicons/react/24/outline";

export default function BlogTitleGenerator() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("General");

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Panel - AI Title Generator (Sparkles Icon) */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-purple-500" />
            AI Title Generator
          </h2>

          <label className="block text-gray-600 text-sm mb-2">Keyword</label>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            type="text"
            placeholder="Enter your blog keyword..."
            className="w-full border rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <label className="block text-gray-600 text-sm mb-2">Category</label>
          <div className="flex flex-wrap gap-2 mb-6">
            {["General", "Technology", "Business", "Health", "Lifestyle","Food", "Education","Travel"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1 rounded-full border text-sm ${
                  category === cat ? "bg-purple-100 border-purple-400 text-purple-700" : "border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium py-2 rounded-lg transition hover:opacity-95"
            onClick={() => {
              /* generate action — add your handler here */
              console.log("Generate titles for:", keyword, category);
            }}
          >
            
            Generate title
          </button>
        </div>

        {/* Right Panel - Generated titles (Hashtag Icon) */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-right justify-center text-center">
          <h2 className="text-xl font-semibold mb-10 flex items-center gap-2">
            <HashtagIcon className=" item-center w-5 h-5 text-purple-500" />
            Generated titles
          </h2>

          <HashtagIcon className="w-14 h-14 text-gray-300 mb-4" />
          <p className="text-gray-500">
            Enter keywords and click <span className="font-medium">"Generate title"</span> to get started
          </p>
        </div>
      </div>
    </div>
  );
}
