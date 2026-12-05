import { useState } from 'react';

export function CinematicSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="Architectural Horizon Statement"
      className="relative min-h-[76vh] flex items-center justify-center bg-[#171714] overflow-hidden border-b border-[#171714]/15"
    >
      {/* Full-Width Immersive Architectural Panorama */}
      <div className="absolute inset-0 overflow-hidden">
        {!imageError ? (
          <img
            src="/src/assets/images/viola_cinematic_horizon_1796474453577.jpg"
            alt="Minimalist limestone villa infinity terrace overlooking a calm horizon at dusk"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center animate-editorial-zoom"
          />
        ) : (
          <div className="w-full h-full bg-[#171714]" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#171714]/55"
        />
      </div>

      {/* Minimalist Centered Serif Statement */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 py-24 text-center space-y-5">
        <p className="text-[11px] tracking-[0.24em] uppercase text-[#E6D9BE]">
          Architectural Quietude
        </p>
        <h2
          className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.06] text-[#FFFFFF]"
          style={{ textWrap: 'balance' }}
        >
          Some Places Are More Than Places.
        </h2>
        <p className="font-display italic text-[clamp(1.35rem,2.4vw,2rem)] text-[#E6D9BE]">
          They become part of your story.
        </p>
      </div>
    </section>
  );
}
