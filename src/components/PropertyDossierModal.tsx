import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { DemoResidence, VIOLA_INFO } from '../data/violaData';

interface PropertyDossierModalProps {
  residence: DemoResidence | null;
  onClose: () => void;
  onRequestBriefing: (residence: DemoResidence) => void;
}

export function PropertyDossierModal({
  residence,
  onClose,
  onRequestBriefing,
}: PropertyDossierModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [residence?.id]);

  useEffect(() => {
    if (!residence) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [residence, onClose]);

  if (!residence) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#171714]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] text-[#171714] border border-[#171714]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property dossier"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#F7F5F0]/90 text-[#171714] border border-[#171714]/20 hover:bg-[#171714] hover:text-[#F7F5F0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Full-Width Architectural Study */}
        <div className="relative aspect-[16/9] w-full bg-[#EDE9E1] overflow-hidden border-b border-[#171714]/10">
          {!imageError ? (
            <img
              src={residence.imageSrc}
              alt={residence.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8">
              <span className="font-display text-3xl text-[#171714]">{residence.name}</span>
            </div>
          )}
        </div>

        {/* Editorial Dossier Details */}
        <div className="p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="space-y-3 border-b border-[#171714]/10 pb-6">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#B69A67]">
              {residence.demoTag}
            </p>
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3">
              <h3
                id="property-dossier-title"
                className="font-display text-3xl sm:text-4xl font-normal text-[#171714]"
                style={{ textWrap: 'balance' }}
              >
                {residence.name}
              </h3>
              <p className="font-display text-xl sm:text-2xl text-[#171714] shrink-0">
                {residence.priceDisplay}
              </p>
            </div>
            <p className="text-[14px] text-[#77736C]">{residence.location}</p>
          </div>

          {/* Unboxed Architectural Specifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-2 border-b border-[#171714]/10 pb-6 text-[14px]">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#77736C]">
                Property Type
              </p>
              <p className="mt-1 font-medium text-[#171714]">{residence.propertyType}</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#77736C]">
                Bedrooms
              </p>
              <p className="mt-1 font-mono tabular-nums font-medium text-[#171714]">
                {residence.bedrooms} Bedrooms
              </p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#77736C]">
                Bathrooms
              </p>
              <p className="mt-1 font-mono tabular-nums font-medium text-[#171714]">
                {residence.bathrooms} Bathrooms
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-[11px] tracking-[0.18em] uppercase text-[#77736C]">
                Architectural Overview
              </h4>
              <p className="text-[15px] leading-[1.8] text-[#171714]/90">{residence.summary}</p>
            </div>

            <div className="md:col-span-5 space-y-3">
              <h4 className="text-[11px] tracking-[0.18em] uppercase text-[#77736C]">
                Considered Details
              </h4>
              <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#77736C]">
                {residence.architecturalNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#B69A67] mt-0.5">
                      —
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Transparent Demonstration Disclosure */}
          <div className="bg-[#EDE9E1] border border-[#171714]/10 p-4 text-[12px] leading-[1.6] text-[#77736C]">
            {VIOLA_INFO.demoDisclaimer}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => onRequestBriefing(residence)}
              className="inline-flex items-center gap-3 px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#171714] text-[#F7F5F0] hover:bg-[#B69A67] hover:text-[#171714] transition-colors cursor-pointer"
            >
              <span>Request Private Briefing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-[11px] tracking-[0.16em] uppercase text-[#77736C] hover:text-[#171714] border border-[#171714]/20 transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
