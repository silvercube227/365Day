import { useState, useEffect } from "react";

export default function PenguinGame({ onComplete }) {
  const [penguins, setPenguins] = useState([]);
  const [caught, setCaught] = useState(0);

  // Constants
  const PENGUIN_SIZE = 8; // approximate % of screen width
  const SAFE_ZONES = {
    top: 20,    // leave space for title + counter
    bottom: 85, // leave space for swipe text
  };

  // Spawn penguins away from text
  useEffect(() => {
    const spawn = () => {
      const arr = Array.from({ length: 10 }, (_, i) => ({
        id: i,
        x: Math.random() * (100 - PENGUIN_SIZE), // 0–92%
        y:
          Math.random() * (SAFE_ZONES.bottom - SAFE_ZONES.top) +
          SAFE_ZONES.top,
        facingLeft: Math.random() > 0.5,
      }));
      setPenguins(arr);
    };
    spawn();
  }, []);

  // Move penguins every ~0.8s
  useEffect(() => {
    const interval = setInterval(() => {
      setPenguins((prev) =>
        prev.map((p) => {
          const dx = (Math.random() - 0.5) * 40;
          const dy = (Math.random() - 0.5) * 30;

          let newX = p.x + dx;
          let newY = p.y + dy;

          // Keep within bounds
          newX = Math.min(100 - PENGUIN_SIZE, Math.max(0, newX));
          newY = Math.min(SAFE_ZONES.bottom, Math.max(SAFE_ZONES.top, newY));

          const facingLeft = dx < 0 ? true : dx > 0 ? false : p.facingLeft;
          return { ...p, x: newX, y: newY, facingLeft };
        })
      );
    }, 700 + Math.random() * 300);

    return () => clearInterval(interval);
  }, []);

  // Catch penguin
  const catchPenguin = (id) => {
    setPenguins((prev) => prev.filter((p) => p.id !== id));
    setCaught((prev) => {
      const newCount = prev + 1;
      if (newCount >= 5 && onComplete) onComplete();
      return newCount;
    });
  };

  return (
    <div className="absolute inset-0 w-full h-full min-h-screen overflow-hidden select-none">

      {/* counter */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-lg sm:text-xl font-semibold bg-black/30 px-4 py-1 rounded-full z-20 backdrop-blur-sm">
        🐧 Caught {caught}/5
      </div>

      {/* penguins */}
      {penguins.map((p) => (
        <button
          key={p.id}
          onClick={() => catchPenguin(p.id)}
          className="absolute transition-all duration-1000 ease-in-out hover:scale-110 active:scale-90"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
        >
          <img
            src="/images/Emojione_1F427.svg"
            alt="penguin"
            className={`w-14 sm:w-16 md:w-20 select-none drop-shadow-lg animate-waddle ${
              p.facingLeft ? "scale-x-[-1]" : ""
            }`}
          />
        </button>
      ))}

      {/* completion message */}
      {caught >= 5 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center text-2xl sm:text-3xl font-bold animate-fade-in z-30">
          Lucky Number 5! 
          <p className="text-lg sm:text-xl mt-2">Swipe or tap to continue</p>
        </div>
      )}
    </div>
  );
}