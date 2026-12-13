import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SignatureTrajectory, TheLineLogo } from './BrandMark';

interface PublicationSectionProps {
  onRequestUpdates: () => void;
}

export function PublicationSection({ onRequestUpdates }: PublicationSectionProps) {
  return (
    <section
      id="publications"
      className="bg-white py-16 lg:py-[88px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        <div className="bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-6 md:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: 6 cols */}
          <div className="md:col-span-8 lg:col-span-6">
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              Coming soon · Publications
            </p>
            <h2 className="mt-2 text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722] text-balance">
              Ideas worth exploring.{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">
                Knowledge worth keeping.
              </span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#303B36] max-w-[480px]">
              Take visual learning beyond the screen with upcoming TheLine publications. Designed
              as tactile field guides for clear diagrams, structured models, and independent
              thinking.
            </p>
            <p className="mt-3 text-[13px] text-[#747D77]">
              Cover study shown below; official title and release schedule to be announced.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onRequestUpdates}
                className="min-h-[44px] px-6 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[14px] font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Get Publication Updates</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: 6 cols — 2:3 white editorial book cover mockup */}
          <div className="md:col-span-8 lg:col-span-6 flex justify-center">
            <div className="w-[215px] md:w-[230px] aspect-[2/3] bg-white border border-[#E7EBE8] rounded-sm p-6 flex flex-col justify-between shadow-[0_14px_30px_-18px_rgba(32,39,34,0.18)]">
              <div className="flex items-center justify-between border-b border-[#E7EBE8] pb-3">
                <TheLineLogo tone="dark" size="sm" />
                <span className="font-technical text-[10px] text-[#747D77]">
                  Cover Study
                </span>
              </div>

              <div className="my-4">
                <p className="font-technical text-[10px] text-[#527B9A]">
                  TheLine · Publications
                </p>
                <p className="mt-1.5 font-editorial italic text-[23px] leading-[1.15] text-[#202722]">
                  Visual Knowledge
                </p>
                <p className="mt-1 text-[11px] text-[#747D77]">
                  Working study · Title TBA
                </p>
                <div className="mt-4 bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-2">
                  <SignatureTrajectory variant="book" className="w-full h-auto" />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7EBE8] flex items-center justify-between text-[10px] font-technical text-[#747D77]">
                <span>Gerald Hollaus</span>
                <span className="text-[#EA7949] font-medium">theline.at</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
