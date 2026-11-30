import { describe, expect, it } from 'vitest';
import { actionTypes, initialState, pageSizes, playerTags, stages } from '../src/state/initialState.js';

describe('source-state contract', () => {
  it('starts with an array and never stores a derived slice', () => {
    expect(Array.isArray(initialState.evidenceList)).toBe(true);
    expect(initialState).not.toHaveProperty('visibleItems');
    expect(initialState).not.toHaveProperty('filteredItems');
    expect(initialState.currentPage).toBe(1);
    expect(pageSizes).toContain(initialState.pageSize);
  });

  it('protects shared defaults and exposes valid filter choices', () => {
    expect(Object.isFrozen(initialState)).toBe(true);
    expect(Object.isFrozen(initialState.evidenceList)).toBe(true);
    expect(Object.isFrozen(actionTypes)).toBe(true);
    expect(playerTags).toContain(initialState.filterTag);
    expect(stages).toContain(initialState.stage);
  });
});
