import React, { useState, useEffect } from "react";
import {
  Image as ImageIcon,
  Camera as CameraIcon,
  Calendar as CalendarIcon,
  Eye as EyeIcon,
  Heart as HeartIcon,
  Upload as UploadIcon,
  X as XIcon,
  Loader as LoaderIcon,
  Video as VideoIcon,
} from "lucide-react";
import { db, storage } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
} from "firebase/firestore";
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

const Gallery = () => {
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [filesToUpload, setFilesToUpload] = useState([]);
  const [error, setError] = useState("");

  // Fetch media items from Firestore in real time
  useEffect(() => {
    const q = query(collection(db, "gallery"), orderBy("uploadedAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setMediaItems(items);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching gallery:", err);
        setError("Failed to load gallery. Please refresh the page.");
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Unique categories from media items
  const categories = [
    "All",
    ...new Set(mediaItems.map((item) => item.category).filter(Boolean)),
  ];

  // Filter media items based on selected category
  const filteredItems =
    selectedCategory === "All"
      ? mediaItems
      : mediaItems.filter((item) => item.category === selectedCategory);

  // Handle file selection (multiple, images and videos)
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setFilesToUpload(files);
    setShowUploadModal(true);
  };

  // Upload files to Firebase Storage and Firestore
  const handleUpload = async () => {
    if (filesToUpload.length === 0) return;
    setUploading(true);
    setError("");

    for (const file of filesToUpload) {
      const fileId = `${Date.now()}_${file.name}`;
      const storageRef = ref(storage, `gallery/${fileId}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      // Track progress
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress((prev) => ({ ...prev, [file.name]: progress }));
        },
        (err) => {
          console.error(`Upload error for ${file.name}:`, err);
          setError(`Failed to upload ${file.name}. Please try again.`);
        }
      );

      try {
        const snapshot = await uploadTask;
        const downloadURL = await getDownloadURL(snapshot.ref);

        // Determine media type
        const mediaType = file.type.startsWith("video/") ? "video" : "image";

        // Save metadata to Firestore – title is optional, we won't use it for display
        await addDoc(collection(db, "gallery"), {
          mediaUrl: downloadURL,
          category: "Uncategorized",
          mediaType: mediaType,
          uploadedAt: new Date(),
          fileName: file.name,
        });
      } catch (err) {
        console.error("Error saving metadata:", err);
        setError(`Error saving ${file.name}. Please try again.`);
      }
    }

    // Cleanup after upload
    setUploading(false);
    setFilesToUpload([]);
    setShowUploadModal(false);
    setUploadProgress({});
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .gallery-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
      <div className="gallery-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5 pt-24">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-300 via-gray-800 to-black text-white py-20">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Our <span className="text-[#FF000F]/70">Portfolio</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Explore our creative work – images and videos from our projects
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => document.getElementById("fileInput").click()}
                  className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 text-white hover:bg-white/20 transition flex items-center gap-2"
                >
                
                </button>
                <input
                  id="fileInput"
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <section className="py-10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border ${
                    selectedCategory === category
                      ? "bg-[#FF000F] text-white border-[#FF000F] shadow-lg"
                      : "bg-white text-gray-700 hover:bg-[#FF000F]/5 border-[#FF000F]/20 hover:border-[#FF000F]/40"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            {loading ? (
              <div className="text-center py-20">
                <LoaderIcon className="animate-spin mx-auto text-[#FF000F]" size={48} />
                <p className="mt-4 text-gray-500">Loading gallery...</p>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-20">
                <ImageIcon size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">No media found in this category.</p>
                <button
                  onClick={() => document.getElementById("fileInput").click()}
                  className="mt-4 px-6 py-2 bg-[#FF000F] text-white rounded-lg"
                >
                  Upload First Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-[#FF000F]/20 animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative h-48 bg-gray-200">
                      {item.mediaType === "video" ? (
                        <video
                          src={item.mediaUrl}
                          className="w-full h-full object-cover"
                          controls={false}
                          muted
                          loop
                          onMouseEnter={(e) => e.target.play()}
                          onMouseLeave={(e) => {
                            e.target.pause();
                            e.target.currentTime = 0;
                          }}
                        >
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <img
                          src={item.mediaUrl}
                          alt={item.category || "Gallery item"}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300"></div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm text-[#FF000F] px-3 py-1 rounded-full text-xs font-semibold shadow-sm flex items-center gap-1">
                          {item.mediaType === "video" ? (
                            <VideoIcon size={12} />
                          ) : (
                            <ImageIcon size={12} />
                          )}
                          {item.category}
                        </span>
                      </div>

                      {/* Hover Overlay Actions */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        <button
                          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#FF000F] hover:bg-[#FF000F] hover:text-white transition-colors"
                          onClick={() => window.open(item.mediaUrl, "_blank")}
                        >
                          <EyeIcon size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Only show date, no title */}
                    <div className="p-4">
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <CalendarIcon size={12} className="text-[#FF000F]" />
                        {item.uploadedAt
                          ? new Date(item.uploadedAt.toDate()).toLocaleDateString()
                          : "Recent"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Upload Media (Images & Videos)
                </h2>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  <XIcon size={20} />
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filesToUpload.map((file) => (
                  <div key={file.name} className="border rounded-lg p-3">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium truncate">{file.name}</span>
                      <span className="text-gray-500">
                        {uploadProgress[file.name]
                          ? `${Math.round(uploadProgress[file.name])}%`
                          : "Pending"}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-[#FF000F] h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${uploadProgress[file.name] || 0}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="px-4 py-2 bg-[#FF000F] text-white rounded-lg hover:bg-[#FF000F]/80 disabled:opacity-50"
                  >
                    {uploading ? "Uploading..." : "Start Upload"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats / Fun Facts */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <CameraIcon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {mediaItems.filter((item) => item.mediaType === "image").length}+
                </h3>
                <p className="text-gray-600">Images</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F]/90 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <VideoIcon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {mediaItems.filter((item) => item.mediaType === "video").length}+
                </h3>
                <p className="text-gray-600">Videos</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F]/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <HeartIcon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">50+</h3>
                <p className="text-gray-600">Happy Clients</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-3xl p-12 text-center text-white shadow-xl">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Create Something Beautiful?
              </h2>
              <p className="text-xl mb-10 max-w-2xl mx-auto">
                Let's bring your vision to life with our design and branding
                expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-white text-[#FF000F] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Start a Project
                </a>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-[#FF000F]/50 text-white rounded-xl font-semibold text-lg hover:bg-[#FF000F]/60 transition-all duration-300 border-2 border-white/30"
                >
                  Call: +254 725 024 084
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Gallery;