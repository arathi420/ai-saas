import { useState } from "react";
import { PhotoIcon, HashtagIcon } from "@heroicons/react/24/outline";

export default function RemoveBackground() {
  const [image, setImage] = useState(null);
  const [isPublic, setIsPublic] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveBackground = () => {
    console.log("Removing background...", { isPublic });
    // API call for background removal will go here
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Panel */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <PhotoIcon className="w-5 h-5 text-purple-500" />
            Remove Background
          </h2>

          {/* Upload */}
          <label className="block text-gray-600 text-sm mb-2">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
                       file:rounded-full file:border-0 file:text-sm file:font-semibold 
                       file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
          />

          {/* Make Public Checkbox */}
          <div className="flex items-center gap-2 mb-4">
            
            <label htmlFor="publicCheck" className="text-sm text-gray-700">
             Supports JPG,PNG and after image formulas
            </label>
          </div>

          {/* Remove Background Button */}
          <button
            onClick={handleRemoveBackground}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium py-2 rounded-lg transition hover:opacity-95 mb-3"
          >
            <PhotoIcon className="w-4 h-4" />
            Remove Background
          </button>
        </div>
          

        {/* Right Panel */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <HashtagIcon className="w-5 h-5 text-purple-500" />
            Processed Image
          </h2>

          {image ? (
            <img src={image} alt="Uploaded" className="max-w-full max-h-80 rounded-lg shadow" />
          ) : (
            <>
              <PhotoIcon className="w-14 h-14 text-gray-300 mb-4" />
              <p className="text-gray-500">
                Upload an image and click{" "}
                <span className="font-medium">"Remove Background"</span> to see the result here.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
