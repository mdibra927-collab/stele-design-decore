import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ListingIntent, VIOLA_INFO } from '../data/violaData';

interface FooterProps {
  onNavigateSection: (sectionId: string, filterIntent?: ListingIntent) => void;
}

type LegalDocument = 'privacy' | 'terms' | null;

export function Footer({ onNavigateSection }: FooterProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDocument>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!legalDoc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc]);

  return (
    <footer className="bg-[#171714] text-[#F7F5F0] pt-20 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F7F5F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-block font-display text-2xl sm:text-[26px] font-medium tracking-[0.22em] text-[#FFFFFF]"
            >
              {VIOLA_INFO.wordmark}
            </a>
            <p className="font-display italic text-lg text-[#B69A67]">
              {VIOLA_INFO.tagline}
            </p>
            <p className="text-[14px] leading-[1.75] text-[#F7F5F0]/65 max-w-sm">
              A considered international real estate practice dedicated to architectural merit,
              privacy, and thoughtful client counsel.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col space-y-3 text-[12px] tracking-[0.16em] uppercase">
              {[
                { label: 'HOME', id: 'home' },
                { label: 'PROPERTIES', id: 'properties', intent: 'all' as ListingIntent },
                { label: 'BUY', id: 'properties', intent: 'buy' as ListingIntent },
                { label: 'SELL', id: 'properties', intent: 'sell' as ListingIntent },
                { label: 'ABOUT', id: 'about-viola' },
                { label: 'CONTACT', id: 'enquiry' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.id, item.intent);
                  }}
                  className="text-[#F7F5F0]/80 hover:text-[#B69A67] transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Verified Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              Contact
            </p>
            <div className="space-y-3 text-[14px] text-[#F7F5F0]/80">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#F7F5F0]/45">
                  Email
                </p>
                <a
                  href={`mailto:${VIOLA_INFO.email}`}
                  className="hover:text-[#B69A67] transition-colors"
                >
                  {VIOLA_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#F7F5F0]/45">
                  Website
                </p>
                <a
                  href={VIOLA_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B69A67] transition-colors"
                >
                  https://viola-estates.com/
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#F7F5F0]/55">
          <p>
            © {currentYear} {VIOLA_INFO.wordmark}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Legal Modal */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171714]/80 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#F7F5F0] text-[#171714] border border-[#171714]/20 p-8 sm:p-10 space-y-5"
          >
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border border-[#171714]/20 text-[#171714] hover:bg-[#171714] hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
              {VIOLA_INFO.wordmark}
            </p>
            <h3 id="legal-modal-title" className="font-display text-3xl text-[#171714]">
              {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>

            {legalDoc === 'privacy' ? (
              <div className="space-y-3 text-[14px] leading-[1.8] text-[#77736C]">
                <p>
                  Viola Estates respects your privacy and discretion. Any contact information or
                  enquiry details submitted through the private enquiry form are used solely to
                  respond to your property correspondence.
                </p>
                <p>
                  Questions regarding personal data or removal requests may be sent directly to{' '}
                  <a
                    href={`mailto:${VIOLA_INFO.email}`}
                    className="text-[#171714] underline underline-offset-4"
                  >
                    {VIOLA_INFO.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-[14px] leading-[1.8] text-[#77736C]">
                <p>
                  Property showcases presented on this website include clearly marked demonstration
                  entries for architectural presentation and design preview purposes.
                </p>
                <p>
                  Pricing, property availability, specifications, and transaction terms remain
                  subject to private verification and formal written agreement with Viola Estates.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
