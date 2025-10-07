import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Hi Helene",
    text: "Happy Anniversary 💕\nLet’s go over our year together 💚",
    color: "bg-gradient-to-r from-green-400 to-purple-600",
  },
  {
    title: "Your 2025 Wrapped",
    text: "Celebrating our year together 💚",
    color: "bg-gradient-to-r from-green-500 to-purple-600",
  },
  {
    title: "#1 Person:",
    text: "Bennett (always 💕)",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  {
    title: "Most played activity:",
    text: "Late night calls (128+ hours)",
    color: "bg-gradient-to-r from-yellow-400 to-pink-500",
  },
  {
    title: "Top memory:",
    text: "Our trip / favorite moment together ✨",
    color: "bg-gradient-to-r from-blue-500 to-teal-500",
  },
  {
    title: "Playlist",
    text: "Click below for your custom playlist 🎶",
    link: "https://open.spotify.com/playlist/yourplaylistid",
    color: "bg-gradient-to-r from-pink-600 to-orange-400",
  },
  {
    title: "Thank you",
    text: "Thank you for still being here. I’m not taking this for granted 💚",
    color: "bg-gradient-to-r from-gray-700 to-black",
  },
];

export default function AnniversaryWrapped() {
  const [index, setIndex] = useState(0);

  const paginate = (direction) => {
    setIndex((prev) => {
      const newIndex = prev + direction;
      if (newIndex < 0) return slides.length - 1;
      if (newIndex >= slides.length) return 0;
      return newIndex;
    });
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center text-white overflow-hidden touch-none select-none">
      <AnimatePresence mode="wait" custom={index}>
        <motion.div
          key={index}
          className={`h-full w-full flex flex-col items-center justify-center text-center p-8 ${slides[index].color}`}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 0, x: 100 },
            visible: {
              opacity: 1,
              x: 0,
              transition: {
                duration: 0.4,
                when: "beforeChildren",
                staggerChildren: 0.5,
              },
            },
            exit: { opacity: 0, x: -100 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -100) paginate(1);
            if (info.offset.x > 100) paginate(-1);
          }}
        >
          {/* Title */}
          <motion.h1
            className="text-4xl font-bold mb-4 whitespace-pre-line"
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            {slides[index].title}
          </motion.h1>

          {/* Text */}
          <motion.p
            className="text-xl mb-6 whitespace-pre-line"
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            {slides[index].text}
          </motion.p>

          {/* Optional Link */}
          {slides[index].link && (
            <motion.a
              href={slides[index].link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-black rounded-full font-semibold hover:bg-gray-200"
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
              }}
            >
              Open Playlist
            </motion.a>
          )}

          {/* Swipe Hint */}
          <motion.p
            className="mt-10 text-sm opacity-80"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.6 } },
            }}
          >
            ← Swipe →
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}