import { BRAND_PHILOSOPHY_PRINCIPLES } from '../data/violaData';

export function BrandPhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-[#EDE9E1] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Sticky Editorial Headline */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              Brand Philosophy
            </p>
            <h2
              className="font-display text-[clamp(2.4rem,4.3vw,3.8rem)] font-normal leading-[1.06] text-[#171714]"
              style={{ textWrap: 'balance' }}
            >
              Property, Thoughtfully Considered.
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#77736C] max-w-md">
              Our advisory practice balances quiet hospitality with international property insight—guided
              by permanence rather than urgency.
            </p>
          </div>

          {/* Right Minimalist Editorial Principles Index */}
          <div className="lg:col-span-7 border-t border-[#171714]/15">
            {BRAND_PHILOSOPHY_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="py-8 sm:py-10 border-b border-[#171714]/15 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-[12px] tracking-[0.18em] text-[#B69A67]">
                  {principle.index}
                </span>
                <div className="sm:col-span-10 space-y-2.5">
                  <h3 className="font-display text-2xl sm:text-[28px] font-normal text-[#171714]">
                    {principle.title}
                  </h3>
                  <p className="text-[15px] leading-[1.8] text-[#77736C]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
