import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { KnowledgeModel } from '../data/modelsData';
import { DiagramRenderer } from './DiagramRenderer';

interface FeaturedVideoSectionProps {
  featuredModel: KnowledgeModel;
  secondaryVideos: KnowledgeModel[];
  onWatchVideo: (model: KnowledgeModel, phaseIndex?: number) => void;
  onOpenChannelPreview: () => void;
}

export function FeaturedVideoSection({
  featuredModel,
  secondaryVideos,
  onWatchVideo,
  onOpenChannelPreview,
}: FeaturedVideoSectionProps) {
  return (
    <section
      id="featured-video"
      className="bg-white py-16 lg:py-[88px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              Featured Video · TheLine YouTube
            </p>
            <h2 className="mt-2 text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722] text-balance">
              See a concept{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">
                come to life.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenChannelPreview}
            className="min-h-[44px] px-5 rounded-sm border border-[#315F49] text-[#315F49] hover:bg-[#315F49] hover:text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore the YouTube Channel</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 7 + 5 column flagship video layout */}
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main 16:9 Featured Video Card */}
          <div className="md:col-span-8 lg:col-span-7">
            <button
              type="button"
              onClick={() => onWatchVideo(featuredModel, 0)}
              aria-label={`Play conceptual video: ${featuredModel.videoTitle}`}
              className="group relative w-full aspect-video bg-[#F7F9F7] border border-[#E7EBE8] hover:border-[#315F49] rounded-sm overflow-hidden text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#315F49]"
            >
              {/* Custom S-Curve Scientific Thumbnail */}
              <div className="absolute inset-0 p-6 md:p-10">
                <DiagramRenderer
                  diagramId={featuredModel.diagramId}
                  activePhaseIndex={1}
                  variant="video"
                />
              </div>

              {/* Top metadata bar (unboxed zero-pill typography) */}
              <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[12px] font-technical text-[#303B36]">
                <span>
                  {featuredModel.categoryLabel} · {featuredModel.figureNumber}
                </span>
                <span className="font-medium text-[#202722]">
                  {featuredModel.videoDuration} · Preview
                </span>
              </div>

              {/* Prominent Central Burnt Orange Play Signal */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full bg-[#EA7949] text-white flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:bg-[#d96839] transition-transform duration-150">
                  <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom caption strip */}
              <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-white/95 border-t border-[#E7EBE8] flex items-center justify-between gap-4">
                <span className="text-[13px] font-semibold text-[#202722] truncate">
                  Watch interactive video walkthrough: {featuredModel.videoTitle}
                </span>
                <span className="text-[12px] font-semibold text-[#315F49] whitespace-nowrap shrink-0">
                  Play Video ↗
                </span>
              </div>
            </button>
          </div>

          {/* Supporting Video Details (5 columns) */}
          <div className="md:col-span-8 lg:col-span-5 flex flex-col justify-between bg-white border border-[#E7EBE8] rounded-sm p-6">
            <div>
              <p className="font-technical text-[11px] uppercase tracking-[0.08em] text-[#527B9A] font-medium">
                {featuredModel.categoryLabel} · {featuredModel.videoDuration}
              </p>

              <h3 className="mt-2 text-[22px] md:text-[24px] font-bold leading-[1.25] text-[#202722]">
                {featuredModel.videoTitle}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#303B36]">
                {featuredModel.videoSummary}
              </p>

              {/* 4 Key Phases */}
              <div className="mt-5 pt-4 border-t border-[#E7EBE8]">
                <p className="font-technical text-[11px] uppercase tracking-[0.08em] text-[#747D77] mb-3">
                  Four Key Model Phases
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featuredModel.phases.map((phase, idx) => (
                    <button
                      key={phase.code}
                      type="button"
                      onClick={() => onWatchVideo(featuredModel, idx)}
                      className="text-left p-2.5 rounded-sm bg-[#F7F9F7] border border-[#E7EBE8] hover:border-[#315F49] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                        <span className="text-[#EA7949] font-semibold">{phase.code}</span>
                        <span>{phase.timestamp}</span>
                      </div>
                      <div className="mt-0.5 text-[13px] font-semibold text-[#202722]">
                        {phase.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7EBE8] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onWatchVideo(featuredModel, 0)}
                className="flex-1 min-h-[44px] px-5 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Play className="w-4 h-4 fill-[#EA7949] text-[#EA7949]" aria-hidden="true" />
                <span>Watch on YouTube</span>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary row: two compact video previews reinforcing YouTube as core product */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryVideos.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => onWatchVideo(video, 0)}
              className="group bg-white border border-[#E7EBE8] hover:border-[#315F49] rounded-sm p-4 flex items-center gap-4 text-left transition-colors cursor-pointer"
            >
              <div className="relative w-36 sm:w-44 aspect-video bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm shrink-0 overflow-hidden p-2">
                <DiagramRenderer diagramId={video.diagramId} variant="compact" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-9 h-9 rounded-full bg-[#EA7949] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-technical text-[11px] text-[#747D77]">
                  {video.categoryLabel} · {video.videoDuration}
                </p>
                <h4 className="mt-1 text-[16px] font-bold text-[#202722] group-hover:text-[#315F49] transition-colors truncate">
                  {video.videoTitle}
                </h4>
                <p className="mt-1 text-[13px] text-[#303B36] line-clamp-2">
                  {video.shortDescription}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
