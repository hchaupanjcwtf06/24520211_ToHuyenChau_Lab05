import { expect,it } from 'vitest';
import { evidenceClips } from '../src/data/evidence.js';
it('provides immutable demonstration records with unique stable IDs',()=>{expect(evidenceClips).toHaveLength(12);expect(new Set(evidenceClips.map(clip=>clip._id)).size).toBe(12);expect(Object.isFrozen(evidenceClips)).toBe(true);expect(evidenceClips.every(Object.isFrozen)).toBe(true);expect(new Set(evidenceClips.map(clip=>clip.playerName))).toEqual(new Set(['Himass','TanVuu']));});
