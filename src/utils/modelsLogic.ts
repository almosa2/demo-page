import { CategoryId, KnowledgeModel } from '../data/modelsData';

export type SortOption = 'featured' | 'alphabetical' | 'category';

export interface ModelFilterInput {
  models: KnowledgeModel[];
  query: string;
  category: CategoryId | 'all';
  sortBy: SortOption;
}

/**
 * Pure filtering and sorting logic for the growing 50+ model catalog.
 */
export function filterAndSortModels({
  models,
  query,
  category,
  sortBy,
}: ModelFilterInput): KnowledgeModel[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = models.filter((model) => {
    const matchesCategory = category === 'all' || model.categoryId === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      model.title.toLowerCase().includes(normalizedQuery) ||
      model.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      model.shortDescription.toLowerCase().includes(normalizedQuery) ||
      model.videoTitle.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  if (sortBy === 'alphabetical') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'category') {
    sorted.sort((a, b) => {
      const catCompare = a.categoryLabel.localeCompare(b.categoryLabel);
      return catCompare !== 0 ? catCompare : a.featuredRank - b.featuredRank;
    });
  } else {
    sorted.sort((a, b) => a.featuredRank - b.featuredRank);
  }

  return sorted;
}

/**
 * Selects videos for the Video Journal section (1 featured + 2 compact previews).
 */
export function selectVideosForCategory(
  models: KnowledgeModel[],
  category: CategoryId | 'latest'
): { featured: KnowledgeModel; secondary: KnowledgeModel[] } {
  const ordered = [...models].sort((a, b) => a.featuredRank - b.featuredRank);

  if (category === 'latest') {
    return {
      featured: ordered[0],
      secondary: ordered.slice(1, 3),
    };
  }

  const inCategory = ordered.filter((m) => m.categoryId === category);
  const featured = inCategory[0] ?? ordered[0];
  const secondaryPool = inCategory.slice(1, 3);
  if (secondaryPool.length < 2) {
    const fallback = ordered.filter(
      (m) => m.id !== featured.id && !secondaryPool.some((s) => s.id === m.id)
    );
    return {
      featured,
      secondary: [...secondaryPool, ...fallback].slice(0, 2),
    };
  }

  return {
    featured,
    secondary: secondaryPool,
  };
}

/**
 * Computes compound interest vs. linear contribution values for interactive diagram previews.
 */
export function computeCompoundSeries(
  principal: number,
  annualRatePercent: number,
  years: number
): Array<{ year: number; compound: number; linear: number }> {
  const safePrincipal = Math.max(0, principal);
  const safeRate = Math.max(0, annualRatePercent) / 100;
  const safeYears = Math.max(1, Math.min(40, Math.round(years)));
  const series: Array<{ year: number; compound: number; linear: number }> = [];

  for (let year = 0; year <= safeYears; year += 1) {
    const compound = Math.round(safePrincipal * Math.pow(1 + safeRate, year));
    const linear = Math.round(safePrincipal * (1 + safeRate * year));
    series.push({ year, compound, linear });
  }
  return series;
}

/**
 * Validates newsletter email input cleanly on the client.
 */
export function validateEmailInput(email: string): { valid: boolean; message?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, message: 'Please enter an email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, message: 'Please enter a valid email address.' };
  }
  return { valid: true };
}
