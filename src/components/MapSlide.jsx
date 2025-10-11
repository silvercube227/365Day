import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function MapSlide() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const locations = [
    {
      name: "Tokyo",
      x: "78%", // longitude-based approximation
      y: "38%",
      photos: ["/images/tokyo-photo-1.jpg", "/images/tokyo-photo-2.jpg"],
    },
    {
      name: "New York",
      x: "33%",
      y: "37%",
      photos: ["/images/nyc-photo-1.jpg", "/images/nyc-photo-2.jpg"],
    },
    {
      name: "Washington DC",
      x: "32%",
      y: "39%",
      photos: ["/images/dc-photo-1.jpg"],
    },
  ];

  const handlePinClick = (location) => {
    setSelectedLocation(location);
    setCurrentPhotoIndex(0);
  };

  const closeGallery = () => setSelectedLocation(null);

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
      <div className="relative w-full max-w-6xl aspect-[2/1] rounded-lg overflow-hidden shadow-2xl">
        <img
          src="/images/World_map_-_low_resolution.svg"
          alt="World map"
          className="w-full h-full object-contain brightness-90"
        />

        {/* Pins */}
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
        <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-50 p-4 animate-fade-in">
          <button
            onClick={closeGallery}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <h2 className="absolute top-4 left-4 text-2xl sm:text-3xl font-bold">
            {selectedLocation.name}
          </h2>

          <div className="relative w-full max-w-4xl">
            <img
              src={selectedLocation.photos[currentPhotoIndex]}
              alt={`${selectedLocation.name} ${currentPhotoIndex + 1}`}
              className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
            />
            {selectedLocation.photos.length > 1 && (
              <>
                <button
                  onClick={prevPhoto}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-2 sm:p-3 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-2 sm:p-3 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-3 py-1 rounded-full text-sm">
              {currentPhotoIndex + 1} / {selectedLocation.photos.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}