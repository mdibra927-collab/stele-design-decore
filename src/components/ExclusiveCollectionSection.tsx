import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EXCLUSIVE_COLLECTION,
  ExclusiveCollectionItem,
} from '../data/violaData';

interface ExclusiveCollectionSectionProps {
  onExploreCollection: (item: ExclusiveCollectionItem) => void;
}

export function ExclusiveCollectionSection({
  onExploreCollection,
}: ExclusiveCollectionSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="collection"
      className="bg-[#F7F5F0] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-20">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#171714]/10 pb-10">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              The Exclusive Collection
            </p>
            <h2
              className="font-display text-[clamp(2.3rem,4.2vw,3.7rem)] font-normal leading-[1.06] text-[#171714]"
              style={{ textWrap: 'balance' }}
            >
              Curated Chapters of Architectural Distinction.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.8] text-[#77736C]">
              Four distinct property categories defined by clarity of proportion, setting, and a
              quiet sensibility that endures across generations.
            </p>
          </div>
        </div>

        {/* 4 Magazine Spreads */}
        <div className="space-y-20 lg:space-y-28">
          {EXCLUSIVE_COLLECTION.map((item, idx) => {
            const imageFirst = idx % 2 === 0;
            const hasImageError = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Cinematic Monograph Photo */}
                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group relative aspect-[16/10] w-full bg-[#EDE9E1] border border-[#171714]/10 overflow-hidden">
                    {!hasImageError ? (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8">
                        <span className="font-display text-2xl text-[#171714]">
                          {item.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
                    {item.index} – {item.title}
                  </div>

                  <h3
                    className="font-display text-3xl sm:text-4xl font-normal leading-[1.12] text-[#171714]"
                    style={{ textWrap: 'balance' }}
                  >
                    {item.subtitle}
                  </h3>

                  <p className="text-[15px] leading-[1.85] text-[#77736C]">
                    {item.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onExploreCollection(item)}
                      className="inline-flex items-center gap-3 pb-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171714] border-b border-[#171714]/40 hover:border-[#B69A67] hover:text-[#B69A67] transition-colors cursor-pointer"
                    >
                      <span>Explore collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
