import { describe, expect, it } from 'vitest';
import { evidenceClips } from '../src/data/evidence.js';
import { playerTags, stages } from '../src/state/initialState.js';

describe('approved evidence fixtures', () => {
  it('provides stable unique document IDs and complete filterable records', () => {
    expect(evidenceClips.length).toBeGreaterThan(6);
    expect(new Set(evidenceClips.map(clip => clip._id)).size).toBe(evidenceClips.length);
    for (const clip of evidenceClips) {
      expect(clip._id).toMatch(/^evidence-/);
      expect(playerTags).toContain(clip.tag);
      expect(stages).toContain(clip.stage);
      expect(clip.title).toBeTruthy();
      expect(clip.playerName).toBeTruthy();
      expect(Object.isFrozen(clip)).toBe(true);
    }
  });
});
