import { describe, expect, it } from 'vitest';
import { evidenceClips } from '../src/data/evidence.js';
import { filterEvidence } from '../src/state/evidenceSelectors.js';

describe('pure evidence filtering', () => {
  it('returns all records when no filters are selected', () => {
    expect(filterEvidence(evidenceClips)).toEqual(evidenceClips);
  });

  it('combines player, stage and query with AND semantics', () => {
    const result = filterEvidence(evidenceClips, { filterTag: 'himass', stage: 'finals', searchQuery: 'erangel' });
    expect(result.map(item => item._id)).toEqual(['evidence-hm-06']);
  });

  it('ignores case, whitespace and Vietnamese accents', () => {
    expect(filterEvidence(evidenceClips, { searchQuery: '  doi CHIEU  ' }).map(item => item._id))
      .toEqual(['evidence-tv-05']);
    expect(filterEvidence(evidenceClips, { searchQuery: 'HIMASS' })).toHaveLength(6);
  });

  it('returns no results without changing order or original records', () => {
    const before = JSON.stringify(evidenceClips);
    expect(filterEvidence(evidenceClips, { searchQuery: 'does-not-exist' })).toEqual([]);
    const filtered = filterEvidence(evidenceClips, { filterTag: 'tanvuu' });
    expect(filtered[0]).toBe(evidenceClips[1]);
    expect(JSON.stringify(evidenceClips)).toBe(before);
  });
});
