import React, { useEffect, useState, useRef } from 'react';

interface CounterProps {
  target: number;
  duration?: number; // duration in ms
  suffix?: string;
  label: string;
}

export const Counter: React.FC<CounterProps> = ({ target, duration = 2000, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const progressRatio = Math.min(progress / duration, 1);
            
            // Easing function: easeOutQuad
            const easedProgress = progressRatio * (2 - progressRatio);
            
            setCount(Math.floor(easedProgress * target));

            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target, duration]);

  return (
    <div ref={elementRef} className="text-center p-6 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-md">
      <div className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-hebron-primary mb-2">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-600">
        {label}
      </div>
    </div>
  );
};
