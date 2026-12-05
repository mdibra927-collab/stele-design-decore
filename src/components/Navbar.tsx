import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ListingIntent, VIOLA_INFO } from '../data/violaData';

interface NavbarProps {
  onNavigateSection: (sectionId: string, filterIntent?: ListingIntent) => void;
  onPrivateEnquiry: () => void;
}

export function Navbar({ onNavigateSection, onPrivateEnquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLink = (sectionId: string, filterIntent?: ListingIntent) => {
    setMobileOpen(false);
    onNavigateSection(sectionId, filterIntent);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#171714]/15 text-[#171714]'
          : 'bg-gradient-to-b from-[#171714]/65 to-transparent border-b border-[#FFFFFF]/20 text-[#FFFFFF]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-[74px] flex items-center justify-between gap-8">
        {/* Left: VIOLA ESTATES Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('home');
          }}
          className="font-display text-[21px] lg:text-[23px] font-medium tracking-[0.22em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A67]"
        >
          {VIOLA_INFO.wordmark}
        </a>

        {/* Center: Minimalist Editorial Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[11px] font-medium tracking-[0.18em] uppercase"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLink('home');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            HOME
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleLink('properties', 'all');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            PROPERTIES
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleLink('properties', 'buy');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            BUY
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleLink('properties', 'sell');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            SELL
          </a>
          <a
            href="#about-viola"
            onClick={(e) => {
              e.preventDefault();
              handleLink('about-viola');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            ABOUT
          </a>
          <a
            href="#enquiry"
            onClick={(e) => {
              e.preventDefault();
              handleLink('enquiry');
            }}
            className="py-1 hover:text-[#B69A67] transition-colors whitespace-nowrap shrink-0"
          >
            CONTACT
          </a>
        </nav>

        {/* Right: PRIVATE ENQUIRY Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPrivateEnquiry();
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A67] ${
              isScrolled
                ? 'border-[#171714] bg-[#171714] text-[#F7F5F0] hover:bg-[#B69A67] hover:border-[#B69A67] hover:text-[#171714]'
                : 'border-[#FFFFFF]/65 text-[#FFFFFF] bg-[#171714]/25 hover:bg-[#B69A67] hover:border-[#B69A67] hover:text-[#171714]'
            }`}
          >
            PRIVATE ENQUIRY
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
              isScrolled || mobileOpen
                ? 'border-[#171714]/25 text-[#171714]'
                : 'border-[#FFFFFF]/40 text-[#FFFFFF]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Editorial Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F5F0] text-[#171714] border-t border-[#171714]/15 px-6 py-6 space-y-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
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
                  handleLink(item.id, item.intent);
                }}
                className="py-3.5 text-[12px] tracking-[0.16em] uppercase border-b border-[#171714]/10 hover:text-[#B69A67] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPrivateEnquiry();
            }}
            className="w-full py-3.5 px-5 text-[11px] font-medium tracking-[0.16em] uppercase bg-[#171714] text-[#F7F5F0] hover:bg-[#B69A67] hover:text-[#171714] transition-colors cursor-pointer"
          >
            PRIVATE ENQUIRY
          </button>
        </div>
      )}
    </header>
  );
}
