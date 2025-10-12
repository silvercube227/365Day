import { useState } from "react";

export default function QuizComponent({ slide }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center px-4 pb-24 sm:pb-32">
      {/* The pb-24 adds bottom padding so the answers never overlap navigation/progress bars */}

      <div className="w-full max-w-2xl space-y-6 text-center">
        {/* Image section (only render if exists) */}
        {slide.image && (
          <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 rounded-lg overflow-hidden shadow-2xl mx-auto">
            <img
              src={slide.image}
              alt="Quiz"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Answer options */}
        <div
          className={`grid grid-cols-1 gap-3 mt-4 ${
            !slide.image ? "mt-0 sm:mt-2" : ""
          }`}
        >
          {slide.answers.map((answer, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = answer.correct;

            let buttonClass =
              "w-full p-4 rounded-lg font-semibold transition-all transform hover:scale-105 ";

            if (showResult) {
              if (isCorrect) buttonClass += "bg-green-500 text-white shadow-lg";
              else if (isSelected) buttonClass += "bg-red-500 text-white";
              else buttonClass += "bg-white/30 text-white opacity-50";
            } else {
              buttonClass += isSelected
                ? "bg-white text-black shadow-lg scale-105"
                : "bg-white/20 text-white hover:bg-white/30";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerClick(index)}
                className={buttonClass}
                disabled={showResult}
              >
                {answer.text}
                {showResult && isCorrect && " ✓"}
                {showResult && isSelected && !isCorrect && " ✗"}
              </button>
            );
          })}
        </div>

        {/* Result message */}
        {showResult && (
          <p className="text-center text-lg sm:text-xl font-semibold mt-4">
            {slide.answers[selectedAnswer].correct
              ? "Yippeeeeeee!"
              : "*sad meow*"}
          </p>
        )}
      </div>
    </div>
  );
}