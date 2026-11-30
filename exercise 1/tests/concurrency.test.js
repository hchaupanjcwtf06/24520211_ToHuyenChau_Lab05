import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openDatabaseFixture } from './helpers/databaseFixture.js';
import { EvidenceReel } from '../server/models/EvidenceReel.js';
import { reelFixtures } from '../server/fixtures.js';
describe('real MongoDB concurrent endorsements', () => {
  let fixture;
  beforeAll(async () => { fixture = await openDatabaseFixture(); });
  afterAll(async () => { await fixture?.stop(); });
  it('persists every one of 100 simultaneous successful increments exactly once', async () => {
    const id = reelFixtures[0]._id;
    const before = (await EvidenceReel.findById(id)).endorsements;
    const responses = await Promise.all(Array.from({ length: 100 }, () => request(fixture.app).patch(`/api/v2/reels/${id}/endorse`)));
    expect(responses.every(response => response.status === 200)).toBe(true);
    expect(responses.map(response => response.body.endorsements).sort((a, b) => a - b))
      .toEqual(Array.from({ length: 100 }, (_, index) => before + index + 1));
    expect((await EvidenceReel.findById(id)).endorsements).toBe(before + 100);
    expect((await request(fixture.app).get(`/api/v2/reels/${id}`)).body.endorsements).toBe(before + 100);
  });
});
