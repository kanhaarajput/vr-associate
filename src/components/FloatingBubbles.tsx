"use client";

import React, { useMemo } from "react";

export default function FloatingBubbles() {
  const bubbles = useMemo(
    () => [
      { id: 1, size: 70, left: 8, duration: 16, delay: 0 },
      { id: 2, size: 110, left: 22, duration: 22, delay: 2 },
      { id: 3, size: 45, left: 38, duration: 14, delay: 5 },
      { id: 4, size: 95, left: 55, duration: 19, delay: 1 },
      { id: 5, size: 60, left: 72, duration: 17, delay: 4 },
      { id: 6, size: 120, left: 86, duration: 25, delay: 3 },
      { id: 7, size: 50, left: 94, duration: 15, delay: 6 },
    ],
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble-float absolute rounded-full"
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            left: `${b.left}%`,
            bottom: "-140px",
            background:
              "radial-gradient(circle at 35% 35%, rgba(249, 203, 5, 0.28), rgba(14, 165, 233, 0.15) 60%, rgba(255, 255, 255, 0.05) 100%)",
            border: "1.5px solid rgba(249, 203, 5, 0.35)",
            boxShadow:
              "inset 0 0 15px rgba(255, 255, 255, 0.3), 0 0 25px rgba(249, 203, 5, 0.25)",
            backdropFilter: "blur(2px)",
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
