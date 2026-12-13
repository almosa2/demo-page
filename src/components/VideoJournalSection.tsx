import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  CategoryId,
  KNOWLEDGE_CATEGORIES,
  KnowledgeModel,
  MODELS_CATALOG,
} from '../data/modelsData';
import { selectVideosForCategory } from '../utils/modelsLogic';
import { DiagramRenderer } from './DiagramRenderer';

interface VideoJournalSectionProps {
  onWatchVideo: (model: KnowledgeModel, phaseIndex?: number) => void;
  onOpenChannelPreview: () => void;
}

export function VideoJournalSection({
  onWatchVideo,
  onOpenChannelPreview,
}: VideoJournalSectionProps) {
  const [activeVideoCategory, setActiveVideoCategory] = useState<CategoryId | 'latest'>('latest');

  const { featured, secondary } = selectVideosForCategory(MODELS_CATALOG, activeVideoCategory);

  return (
    <section
      id="video-journal"
      className="bg-white py-16 lg:py-[88px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
          <div>
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              TheLine · Video Journal
            </p>
            <h2 className="mt-2 text-[30px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
              Ideas in{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">motion.</span>
            </h2>
          </div>

          <p className="text-[15px] text-[#303B36] max-w-[400px] leading-[1.55]">
            Discover short, informative, and engaging explanations of scientific and practical
            models.
          </p>
        </div>

        {/* Video Category Navigation */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-7 border-b border-[#E7EBE8]"
          role="tablist"
          aria-label="Filter video journal by discipline"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeVideoCategory === 'latest'}
            onClick={() => setActiveVideoCategory('latest')}
            className={`h-10 px-4 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeVideoCategory === 'latest'
                ? 'bg-[#315F49] text-white border-[#315F49]'
                : 'bg-white text-[#303B36] border-[#E7EBE8] hover:border-[#315F49]'
            }`}
          >
            Latest
          </button>
          {KNOWLEDGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeVideoCategory === cat.id}
              onClick={() => setActiveVideoCategory(cat.id)}
              className={`h-10 px-4 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeVideoCategory === cat.id
                  ? 'bg-[#315F49] text-white border-[#315F49]'
                  : 'bg-white text-[#303B36] border-[#E7EBE8] hover:border-[#315F49]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Main layout: 7 cols featured + 5 cols 2 compact videos */}
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured video (7 cols) */}
          <div className="md:col-span-8 lg:col-span-7">
            <button
              type="button"
              onClick={() => onWatchVideo(featured, 0)}
              className="group w-full h-full bg-white border border-[#E7EBE8] hover:border-[#315F49] rounded-sm overflow-hidden text-left flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div className="relative w-full aspect-video bg-[#F7F9F7] border-b border-[#E7EBE8] p-6 md:p-8">
                <DiagramRenderer diagramId={featured.diagramId} variant="video" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#EA7949] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                  <span>
                    {featured.categoryLabel} · {featured.figureNumber}
                  </span>
                  <span className="text-[#202722] font-medium">{featured.videoDuration}</span>
                </div>
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-[20px] md:text-[22px] font-bold text-[#202722] group-hover:text-[#315F49] transition-colors">
                    {featured.videoTitle}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#303B36] line-clamp-2">
                    {featured.videoSummary}
                  </p>
                </div>
                <span className="text-[13px] font-semibold text-[#315F49] whitespace-nowrap shrink-0">
                  Play Video ↗
                </span>
              </div>
            </button>
          </div>

          {/* Two compact videos (5 cols) */}
          <div className="md:col-span-8 lg:col-span-5 flex flex-col justify-between gap-4">
            {secondary.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => onWatchVideo(video, 0)}
                className="group flex-1 bg-white border border-[#E7EBE8] hover:border-[#315F49] rounded-sm p-4 flex flex-col justify-between text-left transition-colors cursor-pointer"
              >
                <div className="relative w-full h-[136px] bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-2.5 overflow-hidden">
                  <DiagramRenderer diagramId={video.diagramId} variant="compact" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#EA7949] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                    <span>{video.categoryLabel}</span>
                    <span className="text-[#202722] font-medium">{video.videoDuration}</span>
                  </div>
                  <h4 className="mt-1 text-[17px] font-bold text-[#202722] group-hover:text-[#315F49] transition-colors">
                    {video.videoTitle}
                  </h4>
                  <p className="mt-1 text-[13px] text-[#303B36] line-clamp-1">
                    {video.videoSummary}
                  </p>
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={onOpenChannelPreview}
              className="min-h-[48px] px-5 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Watch More on YouTube</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
