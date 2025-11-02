"use client";

import { useEffect, useState, useRef } from "react";

interface MilestoneCounterProps {
  endValue: number;
  duration?: number;
}

export default function MilestoneCounter({ endValue, duration = 2 }: MilestoneCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animationFrameId = useRef<number>();

  const easeOutQuad = (t: number) => t * (2 - t);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const easedProgress = easeOutQuad(progress);
      setCount(Math.floor(easedProgress * endValue));

      if (progress < 1) {
        animationFrameId.current = requestAnimationFrame(step);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrameId.current = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => {
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
        observer.disconnect();
    }
  }, [endValue, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}
