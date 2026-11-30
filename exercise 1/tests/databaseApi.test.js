import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openDatabaseFixture } from './helpers/databaseFixture.js';
import { EvidenceReel } from '../server/models/EvidenceReel.js';
import { reelFixtures } from '../server/fixtures.js';
import { seedReels } from '../server/seed.js';
describe('real MongoDB API', () => {
  let fixture;
  beforeAll(async () => { fixture = await openDatabaseFixture(); });
  afterAll(async () => { await fixture?.stop(); });
  it('returns persisted sorted records and actual timestamps', async () => {
    const result = await request(fixture.app).get('/api/v2/reels');
    expect(result.status).toBe(200);
    expect(result.body.map(reel => reel._id)).toEqual(reelFixtures.map(reel => reel._id));
    expect(result.body[0].createdAt).toBeTruthy();
    expect((await request(fixture.app).get(`/api/v2/reels/${reelFixtures[0]._id}`)).body.endorsements).toBe(0);
  });
  it('rejects negative counters in a real database write', async () => {
    await expect(EvidenceReel.create({ ...reelFixtures[0], _id: '200000000000000000000001', endorsements: -1 })).rejects.toThrow();
    expect(await EvidenceReel.countDocuments()).toBe(3);
  });
  it('does not reset endorsements when the seed is run again', async () => {
    const id = reelFixtures[1]._id;
    await EvidenceReel.findByIdAndUpdate(id, { $inc: { endorsements: 3 } });
    await seedReels();
    expect((await EvidenceReel.findById(id)).endorsements).toBe(3);
    expect(await EvidenceReel.countDocuments()).toBe(3);
  });
});
