import { describe, expect, it } from 'vitest';
import { paginateEvidence } from '../src/state/pagination.js';

const items = Object.freeze(Array.from({ length: 13 }, (_, index) => Object.freeze({ _id: `item-${index + 1}` })));

describe('render-derived pagination', () => {
  it('derives correct slices, total pages and display bounds', () => {
    const result = paginateEvidence(items, 2, 6);
    expect(result).toMatchObject({ page: 2, totalPages: 3, startItem: 7, endItem: 12, totalItems: 13 });
    expect(result.visibleItems.map(item => item._id)).toEqual(['item-7', 'item-8', 'item-9', 'item-10', 'item-11', 'item-12']);
    expect(result.visibleItems[0]).toBe(items[6]);
  });

  it('keeps the final partial page and clamps stale pages purely', () => {
    expect(paginateEvidence(items, 99, 6)).toMatchObject({ page: 3, startItem: 13, endItem: 13 });
    expect(paginateEvidence(items, 3, 6).visibleItems).toHaveLength(1);
    expect(paginateEvidence(items.slice(0, 2), 3, 6).page).toBe(1);
  });

  it('handles an empty collection with zero bounds and no phantom records', () => {
    expect(paginateEvidence([], 5, 6)).toEqual({
      page: 1, pageSize: 6, totalItems: 0, totalPages: 1, startItem: 0, endItem: 0, visibleItems: [],
    });
  });

  it.each([0, -1, 1.5, NaN, Infinity])('handles invalid page/size %s', value => {
    expect(paginateEvidence(items, value, value)).toMatchObject({ page: 1, pageSize: 6 });
  });
});
