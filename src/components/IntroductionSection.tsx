import { useState } from 'react';

export function IntroductionSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="introduction"
      className="bg-[#F7F5F0] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Prose Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              Introduction
            </p>

            <h2
              className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] font-normal leading-[1.06] text-[#171714]"
              style={{ textWrap: 'balance' }}
            >
              An Art of Exceptional Living.
            </h2>

            <p className="text-[16px] lg:text-[17px] leading-[1.8] text-[#77736C] max-w-md">
              At Viola Estates, we believe exceptional property is more than an address. It is a
              reflection of individuality, aspiration, and a considered way of living.
            </p>

            <div className="pt-4 border-t border-[#171714]/10 flex items-center gap-3 text-[12px] text-[#77736C]">
              <span className="text-[#B69A67]">01</span>
              <span aria-hidden="true">·</span>
              <span>Editorial Perspective on International Living</span>
            </div>
          </div>

          {/* Right Asymmetrical Architectural Monograph Frame */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full bg-[#EDE9E1] border border-[#171714]/10 overflow-hidden">
              {!imageError ? (
                <img
                  src="/src/assets/images/viola_intro_pavilion_1796474453665.jpg"
                  alt="Sunlit travertine colonnade pavilion opening to a quiet courtyard garden with sheer linen drapery"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl text-[#171714]">
                    An Art of Exceptional Living
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
