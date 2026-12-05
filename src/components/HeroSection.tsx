import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreProperties: () => void;
  onDiscoverViola: () => void;
}

export function HeroSection({
  onExploreProperties,
  onDiscoverViola,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end bg-[#171714] overflow-hidden"
    >
      {/* Full-Screen Sunlit Contemporary Luxury Mansion */}
      <div className="absolute inset-0 overflow-hidden">
        {!imageError ? (
          <img
            src="/src/assets/images/viola_editorial_hero_daylight_1796474453280.jpg"
            alt="Contemporary luxury limestone mansion with landscaped olive gardens and calm infinity pool in golden natural light"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center animate-editorial-zoom"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#2B2823] to-[#171714]" />
        )}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714]/90 via-[#171714]/45 to-[#171714]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171714]/70 via-[#171714]/25 to-transparent"
        />
      </div>

      {/* Editorial Serif Hero Composition */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 lg:px-12 pt-40 pb-14 lg:pb-20">
        <div className="max-w-3xl space-y-6 animate-editorial-fade">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[#E6D9BE]">
            <span>International Luxury Real Estate</span>
            <span aria-hidden="true" className="text-[#B69A67]">
              ·
            </span>
            <span>Viola Estates</span>
          </div>

          <h1
            className="font-display text-[clamp(3rem,6vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.01em] text-[#FFFFFF]"
            style={{ textWrap: 'balance' }}
          >
            Beyond Property.
            <br />
            Beyond Expectations.
          </h1>

          <p className="text-[17px] lg:text-[19px] leading-[1.6] text-[#F7F5F0]/90 max-w-xl font-normal">
            Discover a more considered approach to exceptional living.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProperties}
              className="inline-flex items-center gap-3 px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#F7F5F0] text-[#171714] hover:bg-[#B69A67] hover:text-[#171714] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A67]"
            >
              <span>EXPLORE PROPERTIES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onDiscoverViola}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#FFFFFF] border border-[#FFFFFF]/55 bg-[#171714]/25 hover:border-[#B69A67] hover:text-[#B69A67] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A67]"
            >
              <span>DISCOVER VIOLA</span>
            </button>
          </div>
        </div>

        {/* Minimalist Scroll Indicator */}
        <div className="mt-14 pt-6 border-t border-[#FFFFFF]/20 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#F7F5F0]/75">
          <span>Curated Residences · Private Advisory</span>
          <a
            href="#introduction"
            onClick={(e) => {
              e.preventDefault();
              onDiscoverViola();
            }}
            className="inline-flex items-center gap-2 text-[#E6D9BE] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
