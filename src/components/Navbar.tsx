import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { TheLineLogo } from './BrandMark';

interface NavbarProps {
  onExploreModels: () => void;
}

const NAV_LINKS = [
  { label: 'Concepts', href: '#model-library' },
  { label: 'Categories', href: '#categories' },
  { label: 'Videos', href: '#video-journal' },
  { label: 'About', href: '#founder' },
  { label: 'Publications', href: '#publications' },
];

export function Navbar({ onExploreModels }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E7EBE8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315F49] shrink-0"
          aria-label="TheLine home"
        >
          <TheLineLogo tone="dark" size="md" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#303B36] hover:text-[#315F49] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#315F49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315F49]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExploreModels}
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-sm bg-[#315F49] text-white text-[13px] font-semibold hover:bg-[#274D3B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315F49]"
          >
            <span>Explore Models</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E7EBE8] text-[#202722] hover:bg-[#F7F9F7] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-white border-t border-[#E7EBE8] px-5 py-4 space-y-2"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="min-h-[44px] flex items-center text-[15px] font-medium text-[#202722] hover:text-[#315F49] border-b border-[#E7EBE8]/60 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onExploreModels();
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-sm bg-[#315F49] text-white text-[14px] font-semibold hover:bg-[#274D3B] cursor-pointer"
            >
              <span>Explore Models</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
