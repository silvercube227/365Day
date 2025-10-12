import SlotCounter from "./SlotCounter";
import QuizComponent from "./QuizComponent";
import TypewriterText from "./TypewriterText";
import MapSlide from "./MapSlide";
import PenguinGame from "./PenguinGame";

export default function Slide({ slide, direction }) {
  const isLeft = direction === "left";
  const animationName = isLeft ? "slideInLeft" : "slideInRight";

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center text-center overflow-hidden`}
      style={{
        animation: `${animationName} 0.6s ease-out forwards`,
      }}
    >
      {/* Aurora background */}
      {slide.aurora && (
        <>
          <div className="absolute inset-0 bg-black" />

          <div
            className="absolute inset-0 blur-3xl animate-aurora opacity-90"
            style={{
              background:
                "linear-gradient(115deg, rgba(0, 45, 155, 0.65), rgba(0, 128, 255, 0.55), rgba(0, 200, 255, 0.45), rgba(0, 255, 204, 0.4))",
              backgroundSize: "400% 400%",
              filter: "saturate(180%) brightness(120%) blur(100px)",
            }}
          />

          <div
            className="absolute inset-0 blur-3xl animate-aurora-slow opacity-70"
            style={{
              background:
                "linear-gradient(160deg, rgba(0, 255, 255, 0.15), rgba(0, 128, 255, 0.15), rgba(255, 255, 255, 0.1))",
              backgroundSize: "300% 300%",
              mixBlendMode: "screen",
              filter: "saturate(180%) brightness(130%)",
            }}
          />

          <div className="absolute inset-0 bg-black/40" />
        </>
      )}

      {!slide.aurora && !slide.image && slide.color && (
        <div className={`absolute inset-0 ${slide.color}`} />
      )}

      {/* Main content */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 md:px-8 text-white">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
          {slide.typewriter ? (
            <TypewriterText text={slide.title} isTitle={true} />
          ) : (
            <span className="animate-fade-in">{slide.title}</span>
          )}
        </h1>

        {/* Content type switch */}
        {slide.type === "counter" ? (
          <SlotCounter />
        ) : slide.type === "quiz" ? (
          <QuizComponent slide={slide} />
        ) : slide.type === "map" ? (
          <MapSlide />
        ) : slide.type === "list" ? (
          <ul className="space-y-4 sm:space-y-5 mt-6 text-left max-w-md mx-auto animate-fade-in-delay">
            {slide.items.map((item, i) => (
              <li
                key={i}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 shadow-lg border border-white/10 transition-transform hover:scale-[1.02]"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">
                  {item.name}
                </h3>
                <p className="text-sm sm:text-base text-white/80">{item.note}</p>
              </li>
            ))}
          </ul>
        ) : slide.type === "penguin" ? (
          <PenguinGame onComplete={() => console.log("🐧 Penguins caught!")} />
        ) : slide.text ? (
          slide.typewriter ? (
            <TypewriterText
              text={slide.text}
              delay={(slide.title?.length || 0) * 80 + 500}
            />
          ) : (
            <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 whitespace-pre-line animate-fade-in-delay">
              {slide.text}
            </p>
          )
        ) : null}

        {/* 🎵 Spotify embed — moved here inside content */}
        {slide.spotify && (
          <div className="mt-6 sm:mt-8 flex justify-center animate-fade-in-delay">
            <iframe
              style={{ borderRadius: "12px" }}
              src={slide.spotify}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="max-w-md w-full shadow-[0_0_25px_rgba(0,255,255,0.3)] border border-white/20 rounded-2xl backdrop-blur-md bg-white/10"
            ></iframe>
          </div>
        )}

        {/* Optional link */}
        {slide.link && (
          <a
            href={slide.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 sm:px-6 sm:py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors animate-fade-in-delay-2 text-sm sm:text-base mt-6"
          >
            Open Playlist
          </a>
        )}
      </div>

      {/* Navigation hint */}
      <p className="absolute bottom-6 sm:bottom-10 text-xs sm:text-sm opacity-80 z-20">
        ← Swipe →
      </p>
    </div>
  );
}