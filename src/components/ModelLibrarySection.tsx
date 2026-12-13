import React from 'react';
import { ArrowUpRight, Play, Search, X } from 'lucide-react';
import {
  CategoryId,
  KNOWLEDGE_CATEGORIES,
  KnowledgeModel,
  MODELS_CATALOG,
  PLATFORM_STATS,
} from '../data/modelsData';
import { filterAndSortModels, SortOption } from '../utils/modelsLogic';
import { DiagramRenderer } from './DiagramRenderer';

interface ModelLibrarySectionProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  showAllModels: boolean;
  onToggleShowAll: () => void;
  onSelectModel: (model: KnowledgeModel, openVideo?: boolean) => void;
}

export function ModelLibrarySection({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  showAllModels,
  onToggleShowAll,
  onSelectModel,
}: ModelLibrarySectionProps) {
  const filteredModels = filterAndSortModels({
    models: MODELS_CATALOG,
    query,
    category: selectedCategory,
    sortBy,
  });

  const isFiltered = query.trim().length > 0 || selectedCategory !== 'all';
  const displayedModels =
    showAllModels || isFiltered ? filteredModels : filteredModels.slice(0, 6);

  return (
    <section
      id="model-library"
      className="bg-white py-16 lg:py-[88px] border-b border-[#E7EBE8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        {/* Heading row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
              The Model Collection · {PLATFORM_STATS.totalPlannedModels} Planned Models
            </p>
            <h2 className="mt-2 text-[30px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
              Find your{' '}
              <span className="font-editorial italic font-normal text-[#315F49]">
                perspective.
              </span>
            </h2>
          </div>

          <p className="text-[15px] text-[#303B36] max-w-[410px] leading-[1.55]">
            Browse the growing collection of scientific and practical models from different fields
            of knowledge.
          </p>
        </div>

        {/* Search, Filter Tabs, and Sort Toolbar */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {/* Search input (~520px on desktop, 44px height) */}
            <div className="relative w-full lg:max-w-[520px]">
              <label htmlFor="model-search-input" className="sr-only">
                Search scientific and practical models
              </label>
              <Search
                className="w-4 h-4 text-[#747D77] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="model-search-input"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search models, theories, or topics (e.g. S-Curve, SWOT, Compound)..."
                className="w-full h-11 pl-10 pr-10 rounded-sm bg-white border border-[#E7EBE8] focus:border-[#315F49] focus:outline-none text-[14px] text-[#202722] placeholder:text-[#747D77]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#747D77] hover:text-[#202722] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-3 self-start lg:self-auto">
              <label
                htmlFor="model-sort-select"
                className="font-technical text-[12px] text-[#747D77] whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="model-sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-11 px-3.5 rounded-sm bg-white border border-[#E7EBE8] focus:border-[#315F49] focus:outline-none text-[13px] font-medium text-[#202722] cursor-pointer"
              >
                <option value="featured">Featured order</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
                <option value="category">By discipline</option>
              </select>
            </div>
          </div>

          {/* Category filter tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter models by discipline"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`h-10 px-4 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#315F49] text-white border-[#315F49]'
                  : 'bg-white text-[#303B36] border-[#E7EBE8] hover:border-[#315F49]'
              }`}
            >
              All Models ({MODELS_CATALOG.length})
            </button>

            {KNOWLEDGE_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`h-10 px-4 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#315F49] text-white border-[#315F49]'
                      : 'bg-white text-[#303B36] border-[#E7EBE8] hover:border-[#315F49]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Grid: 3 columns on desktop, 2 rows (6 items featured) */}
        {displayedModels.length === 0 ? (
          <div className="bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-10 text-center">
            <p className="text-[17px] font-semibold text-[#202722]">
              No matching models found for &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-1.5 text-[14px] text-[#747D77]">
              Try clearing your search or switching back to all disciplines.
            </p>
            <button
              type="button"
              onClick={() => {
                onQueryChange('');
                onCategoryChange('all');
              }}
              className="mt-5 min-h-[44px] px-5 rounded-sm bg-[#315F49] text-white text-[13px] font-semibold hover:bg-[#274D3B] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedModels.map((model) => (
              <article
                key={model.id}
                className="bg-white border border-[#E7EBE8] hover:border-[#315F49] rounded-sm p-5 flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectModel(model, false)}
                    aria-label={`Open ${model.title}`}
                    className="w-full h-[142px] bg-[#F7F9F7] border border-[#E7EBE8] rounded-sm p-2.5 block cursor-pointer"
                  >
                    <DiagramRenderer diagramId={model.diagramId} variant="compact" />
                  </button>

                  <div className="mt-3.5 flex items-center justify-between text-[11px] font-technical text-[#747D77]">
                    <span>
                      {model.categoryLabel} · {model.figureNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#202722]">
                      <Play className="w-3 h-3 text-[#EA7949] fill-[#EA7949]" aria-hidden="true" />
                      <span>{model.videoDuration}</span>
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-[19px] font-bold text-[#202722] leading-[1.3]">
                    {model.title}
                  </h3>

                  <p className="mt-1 text-[13.5px] text-[#303B36] leading-[1.5] line-clamp-2">
                    {model.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7EBE8] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectModel(model, true)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#202722] hover:text-[#EA7949] transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 text-[#EA7949] fill-[#EA7949]" aria-hidden="true" />
                    <span>Watch Video</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectModel(model, false)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#315F49] hover:text-[#202722] transition-colors cursor-pointer"
                  >
                    <span>Open Model</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Footer bar of library */}
        <div className="mt-8 pt-6 border-t border-[#E7EBE8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-technical text-[12px] text-[#747D77]">
            Showing {displayedModels.length} of {filteredModels.length} preview models · Expanding
            to {PLATFORM_STATS.totalPlannedModels} concepts
          </p>

          {!isFiltered && (
            <button
              type="button"
              onClick={onToggleShowAll}
              className="min-h-[44px] px-5 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {showAllModels
                  ? 'Show Compact Preview (6)'
                  : `Explore All Models (${MODELS_CATALOG.length})`}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
