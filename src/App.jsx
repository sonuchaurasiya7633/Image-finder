import React, { useRef, useState } from "react";
import {
  ArrowBigRight,
  Plus,
  Moon,
  Sun,
  RefreshCw,
  Download,
  UploadCloud,
} from "lucide-react";

const App = () => {
  const [src, setSrc] = useState("/vite.svg");
  const [original, setOriginal] = useState({ width: 0, height: 0 });
  const [suggestedHeight, setSuggestedHeight] = useState(0);
  const [suggestedWidth, setSuggestedWidth] = useState(0);
  const [dark, setDark] = useState(false);

  const fileInputRef = useRef(null);

  // Upload image (click input)
  const chooseImage = () => {
    fileInputRef.current.click();
  };

  // Handle file select
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      loadImage(url);
    }
  };

  // Load & get dimensions
  const loadImage = (url) => {
    setSrc(url);
    const image = new Image();
    image.src = url;
    image.onload = () => {
      setOriginal({ width: image.width, height: image.height });
    };
  };

  // Drag & drop image
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      loadImage(url);
    }
  };

  // Height Finder
  const findHeight = (e) => {
    e.preventDefault();
    const width = e.target[0].value;
    const height = (width * original.height) / original.width;
    setSuggestedHeight(Math.round(height));
  };

  // Width Finder
  const findWidth = (e) => {
    e.preventDefault();
    const height = e.target[0].value;
    const width = (height * original.width) / original.height;
    setSuggestedWidth(Math.round(width));
  };

  // Reset values
  const resetAll = () => {
    setSrc("/vite.svg");
    setOriginal({ width: 0, height: 0 });
    setSuggestedHeight(0);
    setSuggestedWidth(0);
    if (fileInputRef.current) fileInputRef.current.value = ""; // clear file input
  };

  // Download image
  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = src;
    link.download = "resized-image.png";
    link.click();
  };

  return (
    <div
      className={`min-h-screen ${
        dark ? "bg-gray-900" : "bg-gray-100"
      } transition-colors duration-300`}
    >
      <div className="w-11/12 md:w-9/12 mx-auto py-10 flex flex-col gap-8 text-gray-900 dark:text-gray-100">
        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-center text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-blue-500 tracking-wide">
            🖼️ Image Resizer
          </h1>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:scale-110 transition-transform shadow-md"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>

        {/* Upload buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={chooseImage}
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-medium px-6 py-3 rounded-lg flex items-center gap-2 hover:scale-105 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-transform shadow-md"
          >
            <Plus className="w-5 h-5" />
            Choose Image
          </button>

          <button
            onClick={resetAll}
            className="bg-gradient-to-r from-gray-500 to-gray-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:scale-105 hover:from-gray-600 hover:to-gray-800 transition-transform shadow-md"
          >
            <RefreshCw className="w-5 h-5" />
            Reset
          </button>

          {src !== "/vite.svg" && (
            <button
              onClick={downloadImage}
              className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:scale-105 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 transition-transform shadow-md"
            >
              <Download className="w-5 h-5" />
              Download
            </button>
          )}
        </div>

        {/* Drag & Drop Area */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-400 rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          onClick={chooseImage}
        >
          <UploadCloud className="w-12 h-12 mb-3 text-gray-500 dark:text-gray-400" />
          <p className="text-lg font-medium">Drag & Drop Image Here</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            or click on <span className="font-semibold">Choose Image</span>
          </p>
        </div>

        {/* Image Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 flex justify-center shadow-lg">
          <img src={src} className="w-[70%] md:w-[40%] rounded-lg" />
        </div>

        {/* Show original size */}
        {original.width > 0 && (
          <div className="text-center text-lg font-semibold">
            Original Size:{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              {original.width} × {original.height}
            </span>
          </div>
        )}

        {/* Finder Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Height Finder */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h1 className="mb-3 bg-rose-500 py-2 px-4 font-bold text-lg text-white w-fit rounded">
              Height Finder
            </h1>
            <form onSubmit={findHeight}>
              <input
                required
                type="number"
                className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 p-3 rounded w-full"
                placeholder="Enter Width"
              />
              <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center gap-1 p-3 rounded mt-3 w-full hover:scale-105 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-transform shadow-md">
                <ArrowBigRight />
                Find
              </button>
            </form>
            <h1 className="mt-4 text-lg font-semibold">
              Suggested Height :{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                {suggestedHeight}
              </span>
            </h1>
          </div>

          {/* Width Finder */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h1 className="mb-3 bg-green-500 py-2 px-4 font-bold text-lg text-white w-fit rounded">
              Width Finder
            </h1>
            <form onSubmit={findWidth}>
              <input
                required
                type="number"
                className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 p-3 rounded w-full"
                placeholder="Enter Height"
              />
              <button className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white flex items-center justify-center gap-1 p-3 rounded mt-3 w-full hover:scale-105 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 transition-transform shadow-md">
                <ArrowBigRight />
                Find
              </button>
            </form>
            <h1 className="mt-4 text-lg font-semibold">
              Suggested Width :{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                {suggestedWidth}
              </span>
            </h1>
          </div>
        </div>

        {/* Resized Preview */}
        {(suggestedHeight > 0 || suggestedWidth > 0) && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center">
            <h2 className="text-xl font-bold mb-4">Preview Resized</h2>
            <img
              src={src}
              style={{
                width: suggestedWidth > 0 ? suggestedWidth : "auto",
                height: suggestedHeight > 0 ? suggestedHeight : "auto",
              }}
              className="mx-auto rounded-lg border"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
