"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Home() {
  // State management
  const [styles, setStyles] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [originalImage, setOriginalImage] = useState<string>("");
  const [generatedImage, setGeneratedImage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingStyles, setIsLoadingStyles] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Production features list
  const productionFeatures = [
    { name: "Add Furniture", icon: "🪑" },
    { name: "Furniture Eraser", icon: "🗑️" },
    { name: "Room Declutter", icon: "✨" },
    { name: "Enhance Photo Quality", icon: "📸" },
    { name: "Material Overlay", icon: "🎨" },
    { name: "Changing Seasons", icon: "🍂" },
    { name: "Rain to Shine", icon: "☀️" },
    { name: "Natural/Virtual Twilight", icon: "🌅" },
    { name: "Pool/Lawn Features", icon: "🏊" },
    { name: "Night to Day", icon: "🌞" },
  ];

  // Fetch interior design styles on component mount
  useEffect(() => {
    fetchStyles();
  }, []);

  // Handle ESC key to close lightbox
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxImage) {
        setLightboxImage(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [lightboxImage]);

  // Open image in lightbox
  const openLightbox = (image: string, title: string) => {
    setLightboxImage(image);
    setLightboxTitle(title);
  };

  // Fetch available interior design styles from API
  const fetchStyles = async () => {
    try {
      setIsLoadingStyles(true);
      const response = await fetch("/api/styles");
      const data = await response.json();
      setStyles(data.styles);
      if (data.styles.length > 0) {
        setSelectedStyle(data.styles[0]);
      }
    } catch (error) {
      console.error("Error fetching styles:", error);
      // Fallback styles
      const fallbackStyles = [
        "Scandinavian",
        "Modern",
        "Minimalist",
        "Industrial",
        "Mediterranean",
        "Japandi",
      ];
      setStyles(fallbackStyles);
      setSelectedStyle(fallbackStyles[0]);
    } finally {
      setIsLoadingStyles(false);
    }
  };

  // Handle image file upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG or JPG)");
      return;
    }

    // Convert image to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setGeneratedImage(""); // Clear previous generation
    };
    reader.readAsDataURL(file);
  };

  // Generate redesigned interior using AI
  const handleGenerateDesign = async () => {
    if (!originalImage || !selectedStyle) {
      alert("Please upload an image and select a style");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: originalImage,
          style: selectedStyle,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // In production, this would be the actual generated image
        // For MVP, we're returning the original image
        setGeneratedImage(data.generatedImage);
      } else {
        alert("Failed to generate design. Please try again.");
      }
    } catch (error) {
      console.error("Error generating design:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Download generated image
  const handleDownload = () => {
    if (!generatedImage) return;

    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `virtual-staging-${selectedStyle.toLowerCase()}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Animation variants for Framer Motion
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const imageReveal = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Sidebar - Always visible on desktop, toggle on mobile */}
      <aside className="hidden lg:block w-72 h-screen bg-gray-800/90 backdrop-blur-md border-r border-gray-700 overflow-y-auto sticky top-0">
        <div className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-purple-400">Features</h2>
          </div>

          {/* Current Feature */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-400 font-semibold uppercase tracking-wide">
                Active
              </span>
            </div>
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🎨</span>
                <h3 className="font-semibold text-white">Style Redesign</h3>
              </div>
              <p className="text-xs text-gray-400">
                Transform interiors with AI-powered design styles
              </p>
            </div>
          </div>

          {/* Production Features */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wide">
                Production
              </span>
            </div>
            <div className="space-y-2">
              {productionFeatures.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-700/30 border border-gray-600/50 rounded-lg p-3 cursor-not-allowed opacity-60 hover:opacity-80 transition-opacity"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{feature.icon}</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-300">
                        {feature.name}
                      </h4>
                    </div>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded">
                      Soon
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="lg:hidden fixed w-72 h-screen bg-gray-800/95 backdrop-blur-md border-r border-gray-700 z-50 overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-purple-400">Features</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Current Feature */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-400 font-semibold uppercase tracking-wide">
                Active
              </span>
            </div>
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🎨</span>
                <h3 className="font-semibold text-white">Style Redesign</h3>
              </div>
              <p className="text-xs text-gray-400">
                Transform interiors with AI-powered design styles
              </p>
            </div>
          </div>

          {/* Production Features */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wide">
                Production
              </span>
            </div>
            <div className="space-y-2">
              {productionFeatures.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-700/30 border border-gray-600/50 rounded-lg p-3 cursor-not-allowed opacity-60 hover:opacity-80 transition-opacity"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{feature.icon}</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-300">
                        {feature.name}
                      </h4>
                    </div>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded">
                      Soon
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <motion.main
        className="flex-1 text-white p-4 lg:p-8 overflow-x-hidden"
        initial="initial"
        animate="animate"
        variants={fadeIn}
      >
        {/* Mobile Menu Button */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-30 bg-purple-600 hover:bg-purple-700 p-3 rounded-lg shadow-lg transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

      <div className="max-w-7xl mx-auto mt-16 lg:mt-0">
        {/* Header */}
        <motion.div className="text-center mb-12" variants={fadeIn}>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
            AI Virtual Staging
          </h1>
          <p className="text-gray-400 text-lg">
            Transform your interior spaces with AI-powered design
          </p>
        </motion.div>

        {/* Upload and Controls Section */}
        <motion.div
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-gray-700"
          variants={fadeIn}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">
                Upload Interior Image
              </label>
              <div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-purple-500/50"
                >
                  Choose Image
                </motion.button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="h-6 mt-2">
                  {originalImage && (
                    <p className="text-green-400 text-sm">✓ Image uploaded</p>
                  )}
                </div>
              </div>
            </div>

            {/* Style Selection */}
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">
                Select Design Style
              </label>
              <div>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  disabled={isLoadingStyles}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-200"
                >
                  {isLoadingStyles ? (
                    <option>Loading styles...</option>
                  ) : (
                    styles.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))
                  )}
                </select>
                <div className="h-6 mt-2"></div>
              </div>
            </div>

            {/* Generate Button */}
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300 invisible">
                Action
              </label>
              <div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerateDesign}
                  disabled={!originalImage || isLoading}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
                >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Generating...
                  </span>
                ) : (
                  "Generate Design"
                )}
                </motion.button>
                <div className="h-6 mt-2"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Image Display Section */}
        {(originalImage || generatedImage || isLoading) && (
          <motion.div
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
            variants={fadeIn}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Original Image */}
              {originalImage && (
                <motion.div variants={imageReveal}>
                  <h3 className="text-xl font-semibold mb-4 text-gray-200">
                    Original
                  </h3>
                  <div
                    className="relative rounded-lg overflow-hidden bg-gray-900 border border-gray-700 cursor-zoom-in group"
                    onClick={() => openLightbox(originalImage, "Original")}
                  >
                    <img
                      src={originalImage}
                      alt="Original interior"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Zoom indicator */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-12 w-12 text-white drop-shadow-lg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Loading Animation or Generated Image */}
              {isLoading ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative"
                >
                  <h3 className="text-xl font-semibold mb-4 text-gray-200">
                    {selectedStyle} Style
                  </h3>
                  <div className="relative rounded-lg overflow-hidden bg-gray-900 border border-gray-700 aspect-[4/3]">
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20 animate-pulse"></div>

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>

                    {/* Floating particles */}
                    <div className="absolute inset-0 overflow-hidden">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
                          animate={{
                            y: [0, -100],
                            x: [0, Math.random() * 50 - 25],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: i * 0.4,
                          }}
                          style={{
                            left: `${20 + i * 15}%`,
                            bottom: 0,
                          }}
                        />
                      ))}
                    </div>

                    {/* Center content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                      {/* AI brain icon */}
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="mb-6"
                      >
                        <svg
                          className="w-20 h-20 text-purple-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                          />
                        </svg>
                      </motion.div>

                      {/* Loading text */}
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="text-center"
                      >
                        <p className="text-lg font-semibold text-purple-300 mb-2">
                          Generating Your Design
                        </p>
                        <p className="text-sm text-gray-400">
                          AI is reimagining your space in {selectedStyle} style
                        </p>
                      </motion.div>

                      {/* Progress dots */}
                      <div className="flex gap-2 mt-6">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-purple-400 rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.3, 1, 0.3],
                            }}
                            transition={{
                              duration: 1.2,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </div>

                      {/* Circular progress ring */}
                      <motion.div className="mt-8">
                        <svg className="w-16 h-16" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="#374151"
                            strokeWidth="8"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{
                              pathLength: [0, 1, 0],
                              rotate: [0, 360],
                            }}
                            transition={{
                              pathLength: { duration: 2, repeat: Infinity },
                              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                            }}
                            style={{
                              transformOrigin: "50% 50%",
                              strokeDasharray: "1, 1",
                            }}
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#a855f7" />
                              <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ) : generatedImage ? (
                <motion.div variants={imageReveal}>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold text-gray-200">
                      {selectedStyle} Style
                    </h3>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDownload}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-green-500/50 flex items-center gap-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Download
                    </motion.button>
                  </div>
                  <div
                    className="relative rounded-lg overflow-hidden bg-gray-900 border border-gray-700 cursor-zoom-in group"
                    onClick={() => openLightbox(generatedImage, `${selectedStyle} Style`)}
                  >
                    <img
                      src={generatedImage}
                      alt="Generated interior"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Zoom indicator */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-12 w-12 text-white drop-shadow-lg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!originalImage && !generatedImage && (
          <motion.div
            className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-16 border border-gray-700 border-dashed text-center"
            variants={fadeIn}
          >
            <div className="text-gray-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-24 mx-auto mb-4 opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-xl mb-2">No images yet</p>
              <p className="text-sm">
                Upload an interior image to get started with AI virtual staging
              </p>
            </div>
          </motion.div>
        )}
      </div>
      </motion.main>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 z-10 p-3 bg-gray-800/80 hover:bg-gray-700 rounded-full transition-colors group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-300 group-hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </motion.button>

          {/* Image title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="absolute top-4 left-4 z-10"
          >
            <h3 className="text-2xl font-bold text-white bg-gray-800/80 px-6 py-3 rounded-full backdrop-blur-sm">
              {lightboxTitle}
            </h3>
          </motion.div>

          {/* Image container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            className="relative max-w-7xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage}
              alt={lightboxTitle}
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <p className="text-gray-400 text-sm bg-gray-800/80 px-4 py-2 rounded-full backdrop-blur-sm">
              Press <kbd className="px-2 py-1 bg-gray-700 rounded text-white mx-1">ESC</kbd> or click outside to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
