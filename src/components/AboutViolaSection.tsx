import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutViolaSectionProps {
  onEnquire: () => void;
}

export function AboutViolaSection({ onEnquire }: AboutViolaSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [expandedStory, setExpandedStory] = useState(false);

  return (
    <section
      id="about-viola"
      className="bg-[#F7F5F0] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Architectural Living Space Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full bg-[#EDE9E1] border border-[#171714]/10 overflow-hidden">
              {!imageError ? (
                <img
                  src="/src/assets/images/viola_about_interior_1796474454220.jpg"
                  alt="Refined residential living salon with travertine hearth, pale oak timber, and warm natural daylight"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8">
                  <span className="font-display text-3xl text-[#171714]">
                    Viola Estates
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Brand Story Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              About Viola Estates
            </p>

            <h2
              className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] font-normal leading-[1.06] text-[#171714]"
              style={{ textWrap: 'balance' }}
            >
              A Different Perspective on Property.
            </h2>

            <p className="text-[16px] leading-[1.85] text-[#77736C]">
              Viola Estates represents distinctive residences and private real estate aspirations with
              an editorial eye—valuing architectural merit, spatial calm, and unhurried personal
              counsel over convention.
            </p>

            <p className="text-[16px] leading-[1.85] text-[#77736C]">
              Whether advising on a quiet acquisition or positioning an exceptional home for private
              representation, our focus remains singular: clarity, discretion, and thoughtful
              stewardship at every stage.
            </p>

            {expandedStory && (
              <div className="bg-[#EDE9E1] border border-[#171714]/10 p-6 space-y-3 text-[14px] leading-[1.8] text-[#171714]/85">
                <p>
                  Every residence carries a distinct dialogue between light, proportion, and
                  setting. Rather than treating property as inventory, Viola Estates curates each
                  mandate as an individual architectural work—supporting discerning buyers and
                  owners through private introductions and tailored guidance.
                </p>
                <button
                  type="button"
                  onClick={onEnquire}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#171714] hover:text-[#B69A67] transition-colors cursor-pointer pt-1"
                >
                  <span>Arrange a Private Conversation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setExpandedStory((prev) => !prev)}
                className="inline-flex items-center gap-3 px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#171714] text-[#F7F5F0] hover:bg-[#B69A67] hover:text-[#171714] transition-colors cursor-pointer"
              >
                <span>{expandedStory ? 'Close Brand Note' : 'About Viola Estates'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
