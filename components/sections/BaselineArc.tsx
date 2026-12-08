"use client";

import { useEffect, useId, useRef } from "react";

// Drawn above the three offerings on wide screens: two arcs that start at the
// Baseline and land on the two assessments, because both include it. They
// draw themselves in, left to right, the first time they scroll into view.
// On a phone the cards stack and each card's own line says the same thing.
export function BaselineArc({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const gradient = useId();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.dataset.arc = "pre";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.arc = "on";
          observer.disconnect();
        }
      },
      { threshold: 0.7 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const inner = "M50 104 C 54 40, 146 34, 150 99";
  const outer = "M50 104 C 60 -22, 240 -26, 250 99";

  return (
    <div className={`of-arc ${className}`} aria-hidden="true">
      <div className="of-arc-in" ref={ref}>
        <div className="of-arc-wipe">
          <svg viewBox="0 0 300 110" preserveAspectRatio="none">
            <defs>
              <linearGradient
                id={gradient}
                gradientUnits="userSpaceOnUse"
                x1="50"
                y1="0"
                x2="250"
                y2="0"
              >
                <stop offset="0" stopColor="var(--bs-indigo)" />
                <stop offset="1" stopColor="var(--bs-indigo-deep)" />
              </linearGradient>
            </defs>
            <path className="of-arc-glow" d={outer} />
            <path className="of-arc-glow" d={inner} />
            <path className="of-arc-line" d={outer} stroke={`url(#${gradient})`} />
            <path className="of-arc-line" d={inner} stroke={`url(#${gradient})`} />
          </svg>
        </div>

        <span className="of-arc-dot" />

        <svg className="of-arc-tip of-arc-t2" viewBox="0 0 12 9">
          <path d="M0 0 L12 0 L6 9 Z" />
        </svg>
        <svg className="of-arc-tip of-arc-t3" viewBox="0 0 12 9">
          <path d="M0 0 L12 0 L6 9 Z" />
        </svg>

        <span className="of-arc-lbl">Baseline included in both</span>
      </div>
    </div>
  );
}
