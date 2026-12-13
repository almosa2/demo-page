import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { KnowledgeModel } from '../data/modelsData';
import { SignatureTrajectory } from './BrandMark';
import { DiagramRenderer } from './DiagramRenderer';

interface HeroSectionProps {
  heroModel: KnowledgeModel;
  onExploreModels: () => void;
  onWatchFeaturedVideo: (model: KnowledgeModel, phaseIndex?: number) => void;
}

export function HeroSection({
  heroModel,
  onExploreModels,
  onWatchFeaturedVideo,
}: HeroSectionProps) {
  const [activePhase, setActivePhase] = useState(1); // Default highlight on Growth
  const currentPhase = heroModel.phases[activePhase] ?? heroModel.phases[0];

  return (
    <section
      id="top"
      className="relative bg-white overflow-hidden py-12 md:py-16 lg:py-[76px]"
    >
      {/* Subtle Signature Trajectory watermark behind hero visual */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0 relative">
        <div className="hidden lg:block absolute right-0 top-0 w-[700px] h-[380px] pointer-events-none">
          <SignatureTrajectory variant="watermark" className="w-full h-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-8 lg:gap-6 items-center relative z-10">
          {/* Left column: 5 cols on desktop */}
          <div className="md:col-span-8 lg:col-span-5 flex flex-col">
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium mb-4">
              Visual knowledge platform · theline.at
            </p>

            <h1 className="text-[38px] sm:text-[46px] lg:text-[56px] xl:text-[60px] font-bold tracking-[-0.035em] leading-[1.06] text-[#202722]">
              <span className="lg:whitespace-nowrap">Complex ideas.</span>{' '}
              <span className="font-editorial italic font-normal text-[#315F49] lg:block">
                Clear lines.
              </span>
            </h1>

            <p className="mt-5 text-[15px] md:text-[16px] leading-[1.6] text-[#303B36] max-w-[440px]">
              Explore scientific and practical models across different disciplines through visual
              explanations and engaging educational videos. Discover the connections, understand the
              patterns, and think for yourself.
            </p>

            {/* Clear, high-contrast CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreModels}
                className="min-h-[44px] px-6 rounded-sm bg-[#315F49] text-white text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-[#274D3B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315F49]"
              >
                <span>Explore Models</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onWatchFeaturedVideo(heroModel, activePhase)}
                className="min-h-[44px] px-5 rounded-sm bg-white border border-[#202722] text-[#202722] text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-[#F7F9F7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315F49]"
              >
                <span className="w-5 h-5 rounded-full bg-[#EA7949] text-white inline-flex items-center justify-center shrink-0">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>Watch on YouTube</span>
                <ArrowUpRight className="w-4 h-4 text-[#747D77]" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-[12px] text-[#747D77] font-technical">
              See the model · Follow the line · Think for yourself
            </p>
          </div>

          {/* Right column: 7 cols on desktop — Featured Scientific Diagram */}
          <div className="md:col-span-8 lg:col-span-7">
            <div className="bg-white border border-[#E7EBE8] rounded-sm p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E7EBE8]">
                <div className="flex items-center gap-2 text-[12px] text-[#747D77] font-technical">
                  <span className="text-[#315F49] font-medium">Fig. 01</span>
                  <span aria-hidden="true">·</span>
                  <span>Marketing</span>
                  <span aria-hidden="true">·</span>
                  <span>{heroModel.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onWatchFeaturedVideo(heroModel, activePhase)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#315F49] hover:text-[#202722] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#EA7949] fill-[#EA7949]" aria-hidden="true" />
                  <span>Watch Video ({heroModel.videoDuration})</span>
                </button>
              </div>

              {/* Clean white/soft-tinted diagram surface */}
              <div className="bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-3 md:p-4 h-[240px] md:h-[290px]">
                <DiagramRenderer
                  diagramId="product-life-cycle"
                  activePhaseIndex={activePhase}
                  variant="hero"
                />
              </div>

              {/* Interactive 4-phase strip */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Product Life Cycle phases">
                {heroModel.phases.map((phase, idx) => {
                  const isActive = idx === activePhase;
                  return (
                    <button
                      key={phase.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePhase(idx)}
                      className={`text-left p-2.5 rounded-sm border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#315F49] ${
                        isActive
                          ? 'bg-[#F7F9F7] border-[#315F49] text-[#202722]'
                          : 'bg-white border-[#E7EBE8] text-[#747D77] hover:border-[#315F49]/50 hover:text-[#202722]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-technical">
                        <span className={isActive ? 'text-[#EA7949] font-semibold' : ''}>
                          {phase.code}
                        </span>
                        <span>{phase.timestamp}</span>
                      </div>
                      <div className="mt-1 text-[13px] font-semibold text-[#202722] truncate">
                        {phase.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[13px] text-[#303B36] leading-[1.45]">
                <span className="font-semibold text-[#202722]">{currentPhase.label}:</span>{' '}
                {currentPhase.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
