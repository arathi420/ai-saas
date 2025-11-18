// src/Pages/ResumeReview.jsx
import { useState } from "react";
import { DocumentTextIcon, PaperClipIcon } from "@heroicons/react/24/outline";

export default function ResumeReview() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setResumeFile(file);
  };

  const handleReview = () => {
    // TODO: hook up API for resume analysis
    console.log("Review:", { resumeFile, jobDesc, isPublic });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Panel */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <DocumentTextIcon className="w-5 h-5 text-purple-600" />
            Resume Review
          </h2>

          {/* Upload */}
          <label className="block text-gray-700 text-sm mb-2">Upload Resume </label>
          <label className="flex items-center justify-between gap-3 border border-dashed border-gray-300 rounded-lg p-3 cursor-pointer hover:border-purple-400 mb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <PaperClipIcon className="w-5 h-5" />
              <span className="text-sm">
                {resumeFile ? resumeFile.name : "Choose file…"}
              </span>
            </div>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleUpload} className="hidden" />
            <span className="text-xs px-2 py-1 bg-gray-100 rounded"></span>
          </label>

          
         {/* Make Public Checkbox */}
          <div className="flex items-center gap-2 mb-4">
            
            <label htmlFor="publicCheck" className="text-sm text-gray-700">
             Supports PDF,JPG Formats
            </label>
          </div>
         

          {/* Actions */}
          <button
            onClick={handleReview}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium py-2 rounded-lg transition hover:opacity-95"
          >
            <DocumentTextIcon className="w-4 h-4" />
            Review Resume
          </button>
        </div>

        {/* Right Panel */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
            <DocumentTextIcon className="w-5 h-5 text-purple-600" />
            Generated review
          </h2>

          {/* Placeholder / Results */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <DocumentTextIcon className="w-14 h-14 text-gray-300 mb-3" />
            <p className="text-gray-500 text-sm">
              Upload your resume and click <span className="font-medium">"Review Resume"</span> to see feedback here.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
