import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function FounderStrip() {
  return (
    <section
      aria-label="Founder credibility"
      className="bg-white border-y border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0 py-7 md:py-9 min-h-[156px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-5 md:gap-6">
          <img
            src="/assets/aistudio/Portrait_437_464d890a.jpg"
            alt="Gerald Hollaus, Founder and Educator at TheLine"
            referrerPolicy="no-referrer"
            className="w-[92px] h-[114px] md:w-[104px] md:h-[128px] object-cover object-top rounded-sm border border-[#E7EBE8] shrink-0 bg-[#F7F9F7]"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span className="text-[19px] md:text-[22px] font-bold tracking-[-0.015em] text-[#202722]">
                Gerald Hollaus
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#747D77]">
                ·
              </span>
              <span className="text-[14px] md:text-[15px] font-medium text-[#315F49]">
                Founder &amp; Educator
              </span>
            </div>
            <p className="text-[15px] md:text-[17px] text-[#303B36]">
              20 years of university teaching experience.
            </p>
          </div>
        </div>

        <a
          href="#founder"
          className="min-h-[46px] px-6 rounded-sm border border-[#E7EBE8] hover:border-[#315F49] bg-white hover:bg-[#F7F9F7] text-[14px] font-semibold text-[#202722] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#315F49]"
        >
          <span>Meet the Founder</span>
          <ArrowUpRight className="w-4 h-4 text-[#315F49]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
