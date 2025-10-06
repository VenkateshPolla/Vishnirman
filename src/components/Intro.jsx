import React, { useEffect, useState } from "react";

export default function Intro() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [animateLines, setAnimateLines] = useState(false);

  useEffect(() => {
    // Start line animation instantly
    setAnimateLines(true);

    // Start fade-out after 2.2s, remove after 3.2s
    const timer1 = setTimeout(() => setFadeOut(true), 1500);
    const timer2 = setTimeout(() => setVisible(false), 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-all duration-700 ${
        fadeOut ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Top Line Animation */}
      <div
        className={`h-[2px] bg-gradient-to-r from-amber-600 to-yellow-400 mb-4 transition-all duration-1000 ${
          animateLines ? "w-56 md:w-72" : "w-0"
        }`}
      ></div>

      {/* Logo */}
      <img
        src="public/images//logo.png"
        alt="Vishnirman Logo"
        className={`w-60 md:w-72 transition-transform duration-700 ${
          fadeOut ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      />

      {/* Bottom Line Animation */}
      <div
        className={`h-[2px] bg-gradient-to-r from-yellow-400 to-amber-600 mt-4 transition-all duration-1000 delay-300 ${
          animateLines ? "w-56 md:w-72" : "w-0"
        }`}
      ></div>

      {/* Tagline */}
      <p
        className={`mt-6 text-lg md:text-xl text-neutral-700 tracking-[0.2em] font-medium transition-opacity duration-700 ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        EVERY WALL TELLS A STORY
      </p>
    </div>
  );
}
