import test from 'node:test';
import assert from 'node:assert/strict';
import { MODELS_CATALOG } from '../data/modelsData';
import {
  computeCompoundSeries,
  filterAndSortModels,
  selectVideosForCategory,
  validateEmailInput,
} from './modelsLogic';

test('filterAndSortModels returns all models sorted by featuredRank by default', () => {
  const result = filterAndSortModels({
    models: MODELS_CATALOG,
    query: '',
    category: 'all',
    sortBy: 'featured',
  });
  assert.equal(result.length, MODELS_CATALOG.length);
  assert.equal(result[0].id, 'product-life-cycle');
  assert.equal(result[1].id, 'change-curve');
});

test('filterAndSortModels filters by category and search query case-insensitively', () => {
  const innovationCurves = filterAndSortModels({
    models: MODELS_CATALOG,
    query: 's-curve',
    category: 'innovation',
    sortBy: 'featured',
  });
  assert.equal(innovationCurves.length, 1);
  assert.equal(innovationCurves[0].id, 'innovation-s-curve');
});

test('filterAndSortModels sorts alphabetically when requested', () => {
  const sorted = filterAndSortModels({
    models: MODELS_CATALOG,
    query: '',
    category: 'marketing',
    sortBy: 'alphabetical',
  });
  assert.deepEqual(
    sorted.map((m) => m.title),
    ['AIDA Model', 'Ansoff Matrix', 'Market Segmentation', 'Product Life Cycle']
  );
});

test('selectVideosForCategory picks featured and two secondary videos for a category', () => {
  const financeVideos = selectVideosForCategory(MODELS_CATALOG, 'finance');
  assert.equal(financeVideos.featured.categoryId, 'finance');
  assert.equal(financeVideos.secondary.length, 2);
  assert.notEqual(financeVideos.featured.id, financeVideos.secondary[0].id);
});

test('computeCompoundSeries outpaces linear growth over multi-year horizons', () => {
  const series = computeCompoundSeries(1000, 8, 20);
  assert.equal(series.length, 21);
  assert.equal(series[0].compound, 1000);
  assert.equal(series[0].linear, 1000);
  assert.ok(series[20].compound > series[20].linear);
});

test('validateEmailInput rejects empty or malformed email and accepts valid addresses', () => {
  assert.equal(validateEmailInput('').valid, false);
  assert.equal(validateEmailInput('not-an-email').valid, false);
  assert.equal(validateEmailInput('gerald@theline.at').valid, true);
});
