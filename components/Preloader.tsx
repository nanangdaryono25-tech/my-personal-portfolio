"use client";

import { useState, useEffect, useRef } from "react";

const words = [
  "Halo",        // Indonesia
  "Hello",        // Inggris
  "Bonjour",     // Prancis
  "Ciao",        // Italia
  "안녕하세요",    // Korea
  "你好",        // China
  "こんにちは",  // Jepang
  "Привет",        // Rusia
];

const colors = [
  "#3b82f6", // brand-blue
  "#8b5cf6", // brand-purple
  "#ec4899", // brand-pink
  "#10b981", // brand-mint
  "#f59e0b", // brand-amber
  "#3b82f6",
  "#8b5cf6",
  "#ec4899"
];

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [slideUp, setSlideUp] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let currentIndex = 0;
    const textEl = textRef.current;

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex >= words.length) {
        clearInterval(interval);
        setTimeout(() => {
          setSlideUp(true);
          setTimeout(() => {
            setIsVisible(false);
          }, 800);
        }, 300);
        return;
      }

      if (textEl) {
        // Update DOM langsung tanpa memicu re-render React
        textEl.textContent = words[currentIndex] + ".";
        textEl.style.color = colors[currentIndex];

        // Restart animasi slideIn secara instan
        textEl.style.animation = "none";
        void textEl.offsetHeight; // force reflow untuk me-restart animasi
        textEl.style.animation = "slideIn 0.22s ease-out forwards";
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isVisible && !slideUp) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVisible, slideUp]);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#F3F0FF",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: slideUp ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      <div style={{ overflow: "hidden", height: "80px", display: "flex", alignItems: "center" }}>
        <p
          ref={textRef}
          className="preloader-text"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
            fontWeight: 900,
            letterSpacing: "-0.025em",
            color: colors[0],
            margin: 0,
          }}
        >
          {words[0]}.
        </p>
      </div>
      <style>{`
        .preloader-text {
          animation: slideIn 0.22s ease-out forwards;
        }
        @keyframes slideIn {
          from { transform: translateY(60px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}