"use client";

import React, { useEffect, useState } from "react";

export default function BubbleCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Smooth spring trail
  useEffect(() => {
    let animId: number;
    const follow = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(follow);
    };
    animId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animId);
  }, [pos]);

  return (
    <>
      {/* Outer interactive bubble ring */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${trailingPos.x}px`,
          top: `${trailingPos.y}px`,
          width: isHovered ? "54px" : isClicked ? "24px" : "38px",
          height: isHovered ? "54px" : isClicked ? "24px" : "38px",
          background: isHovered
            ? "radial-gradient(circle, rgba(249, 203, 5, 0.45) 0%, rgba(249, 203, 5, 0.08) 80%)"
            : "radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, rgba(249, 203, 5, 0.15) 80%)",
          border: isHovered
            ? "2px solid #F9CB05"
            : "1.5px solid rgba(249, 203, 5, 0.8)",
          boxShadow: isHovered
            ? "0 0 20px rgba(249, 203, 5, 0.6), inset 0 0 10px rgba(249, 203, 5, 0.3)"
            : "0 0 12px rgba(56, 189, 248, 0.4)",
          backdropFilter: "blur(1px)",
        }}
      />
      {/* Core glowing dot */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: isHovered ? "8px" : "6px",
          height: isHovered ? "8px" : "6px",
          backgroundColor: isHovered ? "#F9CB05" : "#38BDF8",
          boxShadow: "0 0 8px #F9CB05",
        }}
      />
    </>
  );
}
