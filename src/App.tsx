/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { CategoryId, KnowledgeModel, MODELS_CATALOG } from './data/modelsData';
import { SortOption } from './utils/modelsLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FounderStrip } from './components/FounderStrip';
import { FeaturedVideoSection } from './components/FeaturedVideoSection';
import { KnowledgeCategoriesSection } from './components/KnowledgeCategoriesSection';
import { ModelLibrarySection } from './components/ModelLibrarySection';
import { PhilosophySection } from './components/PhilosophySection';
import { FounderProfileSection } from './components/FounderProfileSection';
import { VideoJournalSection } from './components/VideoJournalSection';
import { ConnectedKnowledgeSection } from './components/ConnectedKnowledgeSection';
import { PublicationSection } from './components/PublicationSection';
import { Footer, NewsletterSection } from './components/NewsletterAndFooter';
import { VideoModelModal } from './components/VideoModelModal';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showAllModels, setShowAllModels] = useState(false);

  const [activeModalModel, setActiveModalModel] = useState<KnowledgeModel | null>(null);
  const [modalMode, setModalMode] = useState<'video' | 'model'>('video');
  const [modalPhaseIndex, setModalPhaseIndex] = useState(0);

  const newsletterInputRef = useRef<HTMLInputElement | null>(null);

  const heroModel = MODELS_CATALOG[0]; // Product Life Cycle
  const featuredSecondaryVideos = [
    MODELS_CATALOG.find((m) => m.id === 'change-curve') ?? MODELS_CATALOG[1],
    MODELS_CATALOG.find((m) => m.id === 'innovation-s-curve') ?? MODELS_CATALOG[2],
  ];

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenModel = (
    model: KnowledgeModel,
    openVideo = false,
    phaseIndex = 0
  ) => {
    setActiveModalModel(model);
    setModalMode(openVideo ? 'video' : 'model');
    setModalPhaseIndex(phaseIndex);
  };

  const handleFilterInLibrary = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setShowAllModels(true);
    scrollToSection('model-library');
  };

  const handleRequestPublicationUpdates = () => {
    scrollToSection('newsletter');
    window.setTimeout(() => {
      newsletterInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen bg-white text-[#202722]">
      {/* 01. Navigation */}
      <Navbar onExploreModels={() => scrollToSection('model-library')} />

      <main>
        {/* 02. Hero — Brand Introduction */}
        <HeroSection
          heroModel={heroModel}
          onExploreModels={() => scrollToSection('model-library')}
          onWatchFeaturedVideo={(model, phaseIdx = 0) =>
            handleOpenModel(model, true, phaseIdx)
          }
        />

        {/* 03. Founder Credibility Strip */}
        <FounderStrip />

        {/* 04. Featured YouTube Model */}
        <FeaturedVideoSection
          featuredModel={heroModel}
          secondaryVideos={featuredSecondaryVideos}
          onWatchVideo={(model, phaseIdx = 0) => handleOpenModel(model, true, phaseIdx)}
          onOpenChannelPreview={() => scrollToSection('video-journal')}
        />

        {/* 05. Explore Five Knowledge Categories */}
        <KnowledgeCategoriesSection
          onSelectModel={(model, openVideo = false) => handleOpenModel(model, openVideo, 0)}
          onFilterInLibrary={handleFilterInLibrary}
        />

        {/* 06. Complete Model Library Preview */}
        <ModelLibrarySection
          query={searchQuery}
          onQueryChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showAllModels={showAllModels}
          onToggleShowAll={() => setShowAllModels((prev) => !prev)}
          onSelectModel={(model, openVideo = false) => handleOpenModel(model, openVideo, 0)}
        />

        {/* 07. Educational Philosophy — Independent Thinking */}
        <PhilosophySection />

        {/* 08. Founder Profile — Gerald Hollaus */}
        <FounderProfileSection />

        {/* 09. Latest YouTube Videos */}
        <VideoJournalSection
          onWatchVideo={(model, phaseIdx = 0) => handleOpenModel(model, true, phaseIdx)}
          onOpenChannelPreview={() => handleOpenModel(heroModel, true, 0)}
        />

        {/* 10. Connected Knowledge / Related Models */}
        <ConnectedKnowledgeSection
          onSelectModel={(model, openVideo = false) => handleOpenModel(model, openVideo, 0)}
        />

        {/* 11. Book & Publications */}
        <PublicationSection onRequestUpdates={handleRequestPublicationUpdates} />

        {/* 12. Newsletter & Social Media */}
        <NewsletterSection
          emailInputRef={newsletterInputRef}
          onOpenChannelPreview={() => scrollToSection('video-journal')}
        />
      </main>

      {/* 13. Footer */}
      <Footer
        onNavigateCategory={handleFilterInLibrary}
        onOpenChannelPreview={() => scrollToSection('video-journal')}
      />

      {/* Interactive Video & Model Theater Modal */}
      <VideoModelModal
        model={activeModalModel}
        initialMode={modalMode}
        initialPhaseIndex={modalPhaseIndex}
        onClose={() => setActiveModalModel(null)}
        onSwitchModel={(nextModel) => {
          setActiveModalModel(nextModel);
          setModalPhaseIndex(0);
        }}
      />
    </div>
  );
}
