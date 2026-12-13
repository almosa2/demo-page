import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  CategoryId,
  KNOWLEDGE_CATEGORIES,
  KnowledgeModel,
  MODELS_CATALOG,
} from '../data/modelsData';
import { SignatureTrajectory } from './BrandMark';
import { DiagramRenderer } from './DiagramRenderer';

interface KnowledgeCategoriesSectionProps {
  onSelectModel: (model: KnowledgeModel, openVideo?: boolean) => void;
  onFilterInLibrary: (categoryId: CategoryId) => void;
}

export function KnowledgeCategoriesSection({
  onSelectModel,
  onFilterInLibrary,
}: KnowledgeCategoriesSectionProps) {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (categoryId: CategoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  return (
    <section
      id="categories"
      className="bg-white py-16 lg:py-[88px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-10 border-b border-[#E7EBE8]">
          <div>
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              Five Knowledge Categories
            </p>
            <h2 className="mt-2 text-[30px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
              Five fields of{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">
                structured thinking.
              </span>
            </h2>
          </div>
          <p className="text-[15px] text-[#303B36] max-w-[400px] leading-[1.55]">
            Every discipline follows the same visual language—green trajectories, blue reference
            lines, and direct video walkthroughs.
          </p>
        </div>

        {/* 5 Consistent Editorial Category Rows (4 + 8 columns on desktop) */}
        <div className="divide-y divide-[#E7EBE8]">
          {KNOWLEDGE_CATEGORIES.map((category) => {
            const categoryModels = MODELS_CATALOG.filter((m) => m.categoryId === category.id);
            const isExpanded = Boolean(expandedCategories[category.id]);
            const visibleModels = isExpanded
              ? categoryModels
              : categoryModels.filter((m) => m.isFeaturedInCategory).slice(0, 2);

            return (
              <div
                key={category.id}
                className="py-10 lg:py-12 grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-6 items-start"
              >
                {/* Left 4 columns: Category info + Signature Trajectory */}
                <div className="md:col-span-8 lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <p className="font-technical text-[12px] text-[#747D77]">
                      {category.number} · Discipline
                    </p>
                    <h3 className="mt-2 text-[28px] md:text-[32px] font-bold tracking-[-0.02em] leading-[1.2] text-[#202722]">
                      {category.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#303B36] max-w-[360px]">
                      {category.description}
                    </p>

                    <div className="mt-5">
                      <SignatureTrajectory variant="category" />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      className="min-h-[40px] px-4 rounded-sm border border-[#315F49] text-[#315F49] hover:bg-[#315F49] hover:text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? `Show 2 Featured`
                          : `Explore ${category.title} (${categoryModels.length})`}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onFilterInLibrary(category.id)}
                      className="min-h-[40px] px-3 text-[12px] font-semibold text-[#527B9A] hover:text-[#202722] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View in Index →
                    </button>
                  </div>
                </div>

                {/* Right 8 columns: 2 diagram-first model cards per row */}
                <div className="md:col-span-8 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {visibleModels.map((model) => (
                    <article
                      key={model.id}
                      className="bg-white border border-[#E7EBE8] hover:border-[#315F49] rounded-sm p-5 flex flex-col justify-between transition-colors duration-150"
                    >
                      <div>
                        {/* Diagram preview */}
                        <button
                          type="button"
                          onClick={() => onSelectModel(model, false)}
                          aria-label={`Inspect ${model.title} diagram`}
                          className="w-full h-[156px] bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-2.5 block cursor-pointer hover:border-[#315F49]/60 transition-colors"
                        >
                          <DiagramRenderer diagramId={model.diagramId} variant="card" />
                        </button>

                        {/* Unboxed metadata */}
                        <div className="mt-3.5 flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                          <span>
                            {model.figureNumber} · {model.categoryLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#202722]">
                            <Play
                              className="w-3 h-3 text-[#EA7949] fill-[#EA7949]"
                              aria-hidden="true"
                            />
                            <span>{model.videoDuration}</span>
                          </span>
                        </div>

                        <h4 className="mt-1.5 text-[20px] font-bold leading-[1.3] text-[#202722]">
                          {model.title}
                        </h4>

                        <p className="mt-1.5 text-[14px] leading-[1.5] text-[#303B36] line-clamp-2">
                          {model.shortDescription}
                        </p>
                      </div>

                      {/* Card CTAs */}
                      <div className="mt-4 pt-3.5 border-t border-[#E7EBE8] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectModel(model, true)}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#202722] hover:text-[#EA7949] transition-colors cursor-pointer"
                        >
                          <Play
                            className="w-3.5 h-3.5 text-[#EA7949] fill-[#EA7949]"
                            aria-hidden="true"
                          />
                          <span>Watch Video</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectModel(model, false)}
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#315F49] hover:text-[#202722] transition-colors cursor-pointer"
                        >
                          <span>Explore Model</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
