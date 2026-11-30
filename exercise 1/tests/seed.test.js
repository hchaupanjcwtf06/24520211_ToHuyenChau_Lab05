import { describe, expect, it, vi } from 'vitest';
import { seedReels } from '../server/seed.js';
import { reelFixtures } from '../server/fixtures.js';
describe('non-destructive seed', () => {
  it('only inserts missing known records, never clears collections or replaces counters', async () => {
    const updateOne = vi.fn(async () => ({}));
    await seedReels({ updateOne });
    expect(updateOne).toHaveBeenCalledTimes(3);
    for (const record of reelFixtures) {
      expect(updateOne).toHaveBeenCalledWith({ _id: record._id }, { $setOnInsert: record }, { upsert: true, runValidators: true });
      expect(record).not.toHaveProperty('endorsements');
    }
    expect(updateOne.mock.calls[0][1].$setOnInsert).not.toBe(reelFixtures[0]);
  });
});
