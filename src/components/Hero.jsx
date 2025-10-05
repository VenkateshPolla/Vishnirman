import React, { useEffect, useState } from "react";

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // simple fade-in effect
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFade(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background video or fallback image */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        src="/videos/hero.mp4" // 👉 place your video in public/videos/hero.mp4
      />
      {/* if no video, use an image instead
      <img src="/images/hero.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Construction site" /> */}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div
        className={`relative z-10 max-w-6xl mx-auto px-6 text-center text-white transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
          Building <span className="text-orange-400">Spaces</span> that Endure
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-neutral-200 max-w-2xl mx-auto">
          At <strong>VISHNIRMAN</strong>, we bring your architectural vision to
          life with precision engineering, craftsmanship, and on-time delivery.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 transition"
          >
            Get a Free Quote
          </button>
          <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/70 text-white font-semibold hover:bg-white/10 transition"
          >
            View Projects
          </button>
        </div>
      </div>

      {/* Subtle gradient bottom overlay for readability */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black/60 to-transparent" />
    </section>
  );
}
