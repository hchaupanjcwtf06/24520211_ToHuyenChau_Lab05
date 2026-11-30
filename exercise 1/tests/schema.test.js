import { describe, expect, it } from 'vitest';
import { EvidenceReel } from '../server/models/EvidenceReel.js';
const valid = { title: 'POV', player: 'Himass', videoUrl: '/media/demo-erangel.mp4', map: 'Erangel', fps: 60, verticalRecoilDeg: 2, position: 0 };
describe('EvidenceReel contract', () => {
  it('defaults numeric endorsements and enables timestamps and indexes', () => {
    const reel = new EvidenceReel(valid);
    expect(reel.validateSync()).toBeUndefined();
    expect(reel.endorsements).toBe(0);
    expect(EvidenceReel.schema.options.timestamps).toBe(true);
    expect(EvidenceReel.schema.indexes().some(([index]) => index.createdAt === -1 && index.endorsements === -1)).toBe(true);
  });
  it('represents absent player/map/recoil/sync as unknown rather than invented measurements',()=>{const reel=new EvidenceReel({title:'Video 01',videoUrl:'/media/user-clip-01.mp4',fps:30,position:0});expect(reel.validateSync()).toBeUndefined();expect([reel.player,reel.map,reel.verticalRecoilDeg,reel.syncOffsetMs]).toEqual([null,null,null,null]);});
  it.each([{ endorsements: -1 }, { title: '' }, { videoUrl: 'javascript:alert(1)' }, { fps: 0 }, { verticalRecoilDeg: -1 }])('rejects invalid fields %j', overrides => {
    expect(new EvidenceReel({ ...valid, ...overrides }).validateSync()).toBeDefined();
  });
});
