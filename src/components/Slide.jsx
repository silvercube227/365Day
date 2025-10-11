import SlotCounter from "./SlotCounter";
import QuizComponent from "./QuizComponent";
import TypewriterText from "./TypewriterText";
import MapSlide from "./MapSlide";

export default function Slide({ slide, direction }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 md:p-8 ${slide.color} animate-slide-${direction}`}
      style={{
        animation: `slide${direction === 'in' ? 'In' : 'Out'} 0.4s ease-out forwards`
      }}
    >
      {slide.image && (
        <img
          src={slide.image}
          alt=""
          className="absolute inset-0 object-cover w-full h-full opacity-60"
        />
      )}

      <div className="relative z-10 w-full max-w-4xl px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
          {slide.typewriter ? (
            <TypewriterText text={slide.title} isTitle={true} />
          ) : (
            <span className="animate-fade-in">{slide.title}</span>
          )}
        </h1>
        
        {slide.type === "counter" ? (
          <SlotCounter />
        ) : slide.type === "quiz" ? (
          <QuizComponent slide={slide} />
        ) : slide.type === "map" ? (
          <MapSlide />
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

        {slide.link && (
          <a
            href={slide.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 sm:px-6 sm:py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors animate-fade-in-delay-2 text-sm sm:text-base"
          >
            Open Playlist
          </a>
        )}
      </div>

      <p className="absolute bottom-6 sm:bottom-10 text-xs sm:text-sm opacity-80">← Swipe →</p>
    </div>
  );
}