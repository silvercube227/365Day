import { useState, useEffect } from "react";

export default function TypewriterText({ text, isTitle = false, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  // Safety check for undefined text
  const safeText = text || "";

  useEffect(() => {
    // Reset when text changes
    setDisplayedText("");
    setCurrentIndex(0);
    setHasStarted(false);
    
    // Start typing after delay
    const startTimeout = setTimeout(() => {
      setHasStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [safeText, delay]);

  useEffect(() => {
    if (hasStarted && currentIndex < safeText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + safeText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, isTitle ? 80 : 50);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, safeText, isTitle, hasStarted]);

  if (isTitle) {
    return (
      <>
        {displayedText}
        {hasStarted && currentIndex < safeText.length && (
          <span className="animate-pulse">|</span>
        )}
      </>
    );
  }

  return (
    <p className="text-xl mb-6 whitespace-pre-line">
      {displayedText}
      {hasStarted && currentIndex < safeText.length && (
        <span className="animate-pulse">|</span>
      )}
    </p>
  );
}
