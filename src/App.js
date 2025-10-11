import { useState } from "react";
import { slides } from "./data/slides";
import Slide from "./components/Slide";

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('in');
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const paginate = (dir) => {
    setDirection('out');
    setTimeout(() => {
      setIndex((prev) => (prev + dir + slides.length) % slides.length);
      setDirection('in');
    }, 200);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      paginate(1);
    }
    if (touchStart - touchEnd < -75) {
      paginate(-1);
    }
  };

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-100%);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out 0.2s both;
        }

        .animate-fade-in-delay {
          animation: fadeIn 0.6s ease-out 0.4s both;
        }

        .animate-fade-in-delay-2 {
          animation: fadeIn 0.6s ease-out 0.6s both;
        }
      `}</style>
      
      <div 
        className="h-screen w-screen flex items-center justify-center text-white overflow-hidden select-none relative"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Slide slide={slides[index]} direction={direction} />
        
        {/* Navigation buttons - hidden on small screens, visible on md+ */}
        <button
          onClick={() => paginate(-1)}
          className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full z-20 transition-colors"
          aria-label="Previous slide"
        >
          ←
        </button>
        <button
          onClick={() => paginate(1)}
          className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full z-20 transition-colors"
          aria-label="Next slide"
        >
          →
        </button>

        {/* Slide indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection('out');
                setTimeout(() => {
                  setIndex(i);
                  setDirection('in');
                }, 200);
              }}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                i === index ? 'bg-white w-6 sm:w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}