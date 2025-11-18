import { PencilIcon } from "@heroicons/react/24/outline";
import { SparklesIcon } from "@heroicons/react/24/outline";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F8FBFF] p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Card - Article Configuration */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <SparklesIcon className="w-5 h-5 text-blue-500" />
            Article Configuration
          </h2>

          {/* Topic Input */}
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Article Topic
          </label>
          <input
            type="text"
            placeholder="The future of artificial intelligence is..."
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
          />

          {/* Article Length */}
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Article Length
          </label>
          <div className="flex gap-3 mb-5 flex-wrap">
            <button className="px-4 py-2 rounded-full border border-gray-300 text-sm hover:border-blue-400 hover:text-blue-500">
              Short (500-800 words)
            </button>
            <button className="px-4 py-2 rounded-full border border-gray-300 text-sm hover:border-blue-400 hover:text-blue-500">
              Medium (800-1200 words)
            </button>
            <button className="px-4 py-2 rounded-full border border-gray-300 text-sm hover:border-blue-400 hover:text-blue-500">
              Long (1200+ words)
            </button>
          </div>

          {/* Generate Button */}
          <button className="w-full bg-gradient-to-r from-blue-500 to-blue-400 text-white py-2 rounded-lg shadow hover:opacity-90">
            Generate article
          </button>
        </div>

        {/* Right Card - Generated Article */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-6">
            <PencilIcon className="w-5 h-5 text-blue-500" />
            Generated article
          </h2>

          {/* Centered Icon + Text */}
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <PencilIcon className="w-12 h-12 text-gray-400 mb-2" />
            <p className="text-gray-500 text-sm">
              Enter a topic and click <span className="font-medium">"Generate article"</span> to get started
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
