import { expect,it } from 'vitest';
import { evidenceClips } from '../src/data/evidence.js';
it('provides immutable demonstration records with unique stable IDs',()=>{expect(evidenceClips).toHaveLength(12);expect(new Set(evidenceClips.map(clip=>clip._id)).size).toBe(12);expect(Object.isFrozen(evidenceClips)).toBe(true);expect(evidenceClips.every(Object.isFrozen)).toBe(true);expect(new Set(evidenceClips.map(clip=>clip.playerName))).toEqual(new Set(['Himass','TanVuu']));});
it('reuses approved illustrative telemetry from Exercise 1 by map',()=>{for(const clip of evidenceClips){expect(clip.fps).toBe(60);expect(clip.verticalRecoilDeg).toBe({Erangel:1.4,Miramar:2.1,Taego:1.8}[clip.map]);expect(clip.syncOffsetMs).toBe(0);}});
