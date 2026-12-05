import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DEMO_RESIDENCES,
  DemoResidence,
  ListingIntent,
  VIOLA_INFO,
} from '../data/violaData';

interface FeaturedPropertiesSectionProps {
  activeIntent: ListingIntent;
  onChangeIntent: (intent: ListingIntent) => void;
  onSelectResidence: (residence: DemoResidence) => void;
}

const FILTER_OPTIONS: { key: ListingIntent; label: string }[] = [
  { key: 'all', label: 'All Showcase' },
  { key: 'buy', label: 'Buy' },
  { key: 'sell', label: 'Sell' },
];

export function FeaturedPropertiesSection({
  activeIntent,
  onChangeIntent,
  onSelectResidence,
}: FeaturedPropertiesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleResidences =
    activeIntent === 'all'
      ? DEMO_RESIDENCES
      : DEMO_RESIDENCES.filter((item) => item.intentTags.includes(activeIntent));

  const getColumnClasses = (index: number, residence: DemoResidence) => {
    if (visibleResidences.length <= 2) {
      return 'lg:col-span-6';
    }
    if (activeIntent === 'all') {
      if (index === 0) return 'lg:col-span-7';
      if (index === 1) return 'lg:col-span-5';
      if (index === 2) return 'lg:col-span-5';
      return 'lg:col-span-7';
    }
    return residence.layoutSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';
  };

  const getImageAspect = (index: number) => {
    if (activeIntent === 'all' && (index === 1 || index === 2)) {
      return 'aspect-[4/3] lg:aspect-[5/4]';
    }
    return 'aspect-[16/10]';
  };

  return (
    <section
      id="properties"
      className="bg-[#F7F5F0] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-14">
        {/* Editorial Header & Filter Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#171714]/10 pb-10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              Featured Properties
            </p>
            <h2
              className="font-display text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-[#171714]"
              style={{ textWrap: 'balance' }}
            >
              Exceptional Properties.
              <br />
              Extraordinary Perspectives.
            </h2>
          </div>

          {/* Minimalist Architectural Tab Controls */}
          <div
            role="tablist"
            aria-label="Property portfolio perspective"
            className="flex items-center border border-[#171714]/15 bg-[#EDE9E1]/60 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((tab) => {
              const active = activeIntent === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onChangeIntent(tab.key)}
                  className={`px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#171714] text-[#F7F5F0]'
                      : 'text-[#77736C] hover:text-[#171714]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Demonstration Showcase Notice */}
        <div className="bg-[#EDE9E1] border border-[#171714]/10 px-5 py-3.5 text-[12px] text-[#77736C] leading-[1.6]">
          <span className="font-medium text-[#171714] uppercase tracking-[0.12em] mr-2">
            Portfolio Notice:
          </span>
          {VIOLA_INFO.demoDisclaimer}
        </div>

        {/* Asymmetrical Editorial Property Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-16">
          {visibleResidences.map((residence, index) => {
            const hasImageError = Boolean(failedImages[residence.id]);
            return (
              <article
                key={residence.id}
                className={`${getColumnClasses(index, residence)} group flex flex-col justify-between`}
              >
                <div className="space-y-5">
                  <button
                    type="button"
                    onClick={() => onSelectResidence(residence)}
                    className={`block w-full text-left relative ${getImageAspect(
                      index,
                    )} bg-[#EDE9E1] border border-[#171714]/10 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A67]`}
                  >
                    {!hasImageError ? (
                      <img
                        src={residence.imageSrc}
                        alt={residence.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [residence.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8">
                        <span className="font-display text-2xl text-[#171714]">
                          {residence.name}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Unboxed Editorial Card Metadata */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.16em] uppercase">
                      <span className="font-mono text-[#B69A67]">{residence.demoTag}</span>
                      <span className="text-[#77736C]">{residence.propertyType}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-[28px] font-normal leading-[1.15] text-[#171714]">
                        {residence.name}
                      </h3>
                      <span className="font-display text-lg text-[#171714] whitespace-nowrap">
                        {residence.priceDisplay}
                      </span>
                    </div>

                    <p className="text-[14px] text-[#77736C]">{residence.location}</p>

                    <p className="text-[13px] font-mono tabular-nums text-[#77736C] pt-1">
                      {residence.bedrooms} Bedrooms
                      <span aria-hidden="true" className="mx-2.5 text-[#B69A67]">
                        ·
                      </span>
                      {residence.bathrooms} Bathrooms
                      <span aria-hidden="true" className="mx-2.5 text-[#B69A67]">
                        ·
                      </span>
                      {residence.propertyType}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#171714]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectResidence(residence)}
                    className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#171714] hover:text-[#B69A67] transition-colors cursor-pointer"
                  >
                    <span>Discover Property</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
