import { useState, useEffect } from "react";

export default function SlotCounter() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  // Calculate real time since October 5th, 2024
  const calculateTimeSince = () => {
    const startDate = new Date('2024-10-05T00:00:00');
    const now = new Date();
    const diff = now - startDate;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    return { d, h, m, s };
  };

  useEffect(() => {
    // Initial animation phase
    const duration = 2000;
    const steps = 30;
    let step = 0;
    
    const animationInterval = setInterval(() => {
      setDays(Math.floor(Math.random() * 400));
      setHours(Math.floor(Math.random() * 24));
      setMinutes(Math.floor(Math.random() * 60));
      setSeconds(Math.floor(Math.random() * 60));
      step++;
      
      if (step > steps) {
        clearInterval(animationInterval);
        setIsAnimating(false);
        
        // Set to real values and start counting
        const realTime = calculateTimeSince();
        setDays(realTime.d);
        setHours(realTime.h);
        setMinutes(realTime.m);
        setSeconds(realTime.s);
      }
    }, duration / steps);

    return () => clearInterval(animationInterval);
  }, []);

  useEffect(() => {
    if (!isAnimating) {
      // Update every second with real time
      const countInterval = setInterval(() => {
        const realTime = calculateTimeSince();
        setDays(realTime.d);
        setHours(realTime.h);
        setMinutes(realTime.m);
        setSeconds(realTime.s);
      }, 1000);

      return () => clearInterval(countInterval);
    }
  }, [isAnimating]);

  return (
    <div className="text-5xl font-bold space-y-4 mt-8 font-mono">
      <p className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
        {days} <span className="text-2xl opacity-80">days</span>
      </p>
      <p className="animate-fade-in" style={{ animationDelay: '0.8s' }}>
        {hours} <span className="text-2xl opacity-80">hours</span>
      </p>
      <p className="animate-fade-in" style={{ animationDelay: '1.1s' }}>
        {minutes} <span className="text-2xl opacity-80">minutes</span>
      </p>
      <p className="animate-fade-in" style={{ animationDelay: '1.4s' }}>
        {seconds} <span className="text-2xl opacity-80">seconds</span>
      </p>
    </div>
  );
}