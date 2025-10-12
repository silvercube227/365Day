import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function MapSlide() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const locations = [
    {
      name: "Tokyo",
      x: "78%",
      y: "38%",
      photos: [
        "/images/tokyo1.webp",
        "/images/tokyo2.webp",
        "/images/tokyo3.webp",
        "/images/tokyo4.webp",
        "/images/tokyo5.webp",
      ],
    },
    {
      name: "New York",
      x: "33%",
      y: "37%",
      photos: [
        "/images/newyork1.webp",
        "/images/newyork2.webp",
        "/images/newyork3.webp",
        "/images/newyork4.webp",
        "/images/newyork5.webp",
      ],
    },
    {
      name: "Washington DC",
      x: "32%",
      y: "39%",
      photos: [
        "/images/dc1.webp",
        "/images/dc2.webp",
        "/images/dc3.webp",
        "/images/dc4.webp",
        "/images/dc5.webp",
      ],
    },
  ];

  const handlePinClick = (location) => {
    setSelectedLocation(location);
    setCurrentPhotoIndex(0);
    document.body.style.overflow = "hidden"; // disable scroll
  };

  const closeGallery = () => {
    setSelectedLocation(null);
    document.body.style.overflow = "auto"; // re-enable scroll
  };

  const nextPhoto = () =>
    setCurrentPhotoIndex((i) =>
      (i + 1) % selectedLocation.photos.length
    );

  const prevPhoto = () =>
    setCurrentPhotoIndex((i) =>
      i === 0
        ? selectedLocation.photos.length - 1
        : i - 1
    );

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-8">
      {/* 🗺️ Map container */}
      <div className="relative w-full max-w-6xl aspect-[2/1] rounded-lg overflow-hidden shadow-2xl">
        <img
          src="/images/World_map_-_low_resolution.svg"
          alt="World map"
          className="w-full h-full object-contain brightness-90"
        />

        {/* 📍 Location pins */}
        {locations.map((loc, i) => (
          <button
            key={i}
            onClick={() => handlePinClick(loc)}
            className="absolute transform -translate-x-1/2 -translate-y-full group"
            style={{ left: loc.x, top: loc.y }}
          >
            <div className="relative">
              <svg
                width="32"
                height="40"
                viewBox="0 0 32 40"
                className="drop-shadow-lg transition-transform group-hover:scale-110 animate-bounce"
              >
                <path
                  d="M16 0C10.5 0 6 4.5 6 10c0 8 10 20 10 20s10-12 10-20c0-5.5-4.5-10-10-10z"
                  fill="#ef4444"
                  stroke="#991b1b"
                  strokeWidth="2"
                />
                <circle cx="16" cy="10" r="4" fill="white" />
              </svg>
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-xs sm:text-sm font-semibold bg-white px-2 py-1 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-gray-800">
                {loc.name}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* 🖼️ Modal Gallery */}
      {selectedLocation && (
        <div
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-[999] animate-fade-in"
            onClick={closeGallery}
        >
            <div
            className="relative flex flex-col items-center max-w-[90vw] max-h-[85vh] p-2 sm:p-4"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
            {/* Close Button */}
            <button
                onClick={closeGallery}
                className="absolute top-2 right-2 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
            >
                <X className="w-6 h-6 text-white" />
            </button>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 text-white">
                {selectedLocation.name}
            </h2>

            {/* Image container */}
            <div className="relative flex items-center justify-center">
                <img
                src={selectedLocation.photos[currentPhotoIndex]}
                alt={`${selectedLocation.name} ${currentPhotoIndex + 1}`}
                className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
                />

                {/* Arrows */}
                {selectedLocation.photos.length > 1 && (
                <>
                    <button
                    onClick={prevPhoto}
                    className="absolute left-[-2rem] sm:left-[-3rem] top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-2 sm:p-3 rounded-full transition-colors"
                    >
                    <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </button>
                    <button
                    onClick={nextPhoto}
                    className="absolute right-[-2rem] sm:right-[-3rem] top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-2 sm:p-3 rounded-full transition-colors"
                    >
                    <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </button>
                </>
                )}
            </div>

            {/* Counter */}
            <div className="mt-3 bg-white/10 px-3 py-1 rounded-full text-sm text-white">
                {currentPhotoIndex + 1} / {selectedLocation.photos.length}
            </div>
            </div>
        </div>
        )}
    </div>
  );
}