import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SignatureTrajectory } from './BrandMark';

export function FounderProfileSection() {
  const [showApproach, setShowApproach] = useState(false);

  return (
    <section
      id="founder"
      className="bg-white py-16 lg:py-[96px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: 7 cols */}
          <div className="md:col-span-8 lg:col-span-7">
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              The Person Behind the Line
            </p>

            <h2 className="mt-2 text-[32px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
              Meet Gerald{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">Hollaus.</span>
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
              <span className="font-semibold text-[#202722]">Founder &amp; Educator</span>
              <span aria-hidden="true" className="text-[#747D77]">
                ·
              </span>
              <span className="text-[#527B9A] font-medium">
                20 years of university teaching experience
              </span>
            </div>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.65] text-[#303B36] max-w-[580px]">
              <p>
                TheLine is built on the belief that understanding begins with asking better
                questions.
              </p>
              <p>
                Founded by Gerald Hollaus, an educator with 20 years of university teaching
                experience, the platform brings scientific and practical models closer to students
                and curious minds.
              </p>
              <p>
                Its aim is not simply to deliver information, but to inspire people to explore
                ideas, recognize connections, and develop their own perspectives.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowApproach((prev) => !prev)}
                aria-expanded={showApproach}
                className="min-h-[44px] px-6 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[14px] font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {showApproach
                    ? "Hide Gerald's Teaching Approach"
                    : "Discover Gerald's Approach"}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {showApproach && (
              <div className="mt-6 p-5 bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm max-w-[580px] space-y-3">
                <p className="font-technical text-[11px] uppercase tracking-[0.08em] text-[#315F49] font-medium">
                  Teaching Principles
                </p>
                <ul className="space-y-2.5 text-[14px] text-[#303B36]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#315F49] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#202722]">Visual first:</strong> Every abstract
                      theory becomes tangible when drawn as clear relationships and trajectories.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#315F49] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#202722]">Cross-disciplinary clarity:</strong>{' '}
                      Seeing how Marketing, Change, and Finance echo similar patterns builds deeper
                      judgment.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#315F49] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#202722]">Independent thinking:</strong> Models open
                      questions rather than closing discussions.
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Right column: 5 cols — Actual 4:5 portrait with subtle edge Signature Trajectory */}
          <div className="md:col-span-8 lg:col-span-5 relative">
            <div className="relative max-w-[460px] mx-auto lg:mx-0">
              {/* Subtle Signature Trajectory near edge, never touching face */}
              <div className="hidden sm:block absolute -right-8 top-6 bottom-6 w-28 pointer-events-none z-0">
                <SignatureTrajectory variant="portrait" className="w-full h-full" />
              </div>

              <figure className="relative z-10 bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm overflow-hidden">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/assets/aistudio/Portrait_437_464d890a.jpg"
                    alt="Gerald Hollaus, Founder of TheLine"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-white border-t border-[#E7EBE8] flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                  <span className="text-[#202722] font-medium">Gerald Hollaus</span>
                  <span>Founder · Educator</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
