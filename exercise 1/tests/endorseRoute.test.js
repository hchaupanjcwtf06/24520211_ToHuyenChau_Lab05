import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../server/app.js';
const id = '000000000000000000000001';
describe('atomic endorsement contract', () => {
  it('uses a single atomic increment and returns the updated document', async () => {
    const update = vi.fn(async () => ({ _id: id, endorsements: 8 }));
    const result = await request(createApp({ Reel: { findByIdAndUpdate: update } })).patch(`/api/v2/reels/${id}/endorse`);
    expect(result.status).toBe(200);
    expect(result.body.endorsements).toBe(8);
    expect(update).toHaveBeenCalledWith(id, { $inc: { endorsements: 1 } }, { new: true, runValidators: true });
  });
  it('rejects client-controlled counters', async () => {
    const update = vi.fn();
    const result = await request(createApp({ Reel: { findByIdAndUpdate: update } })).patch(`/api/v2/reels/${id}/endorse`).send({ endorsements: 999 });
    expect(result.status).toBe(400);
    expect(update).not.toHaveBeenCalled();
  });
});
