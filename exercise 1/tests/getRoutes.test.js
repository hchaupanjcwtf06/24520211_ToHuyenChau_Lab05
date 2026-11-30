import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../server/app.js';
const id = '000000000000000000000001';
describe('GET routes', () => {
  it('returns sorted collection and detail using database document IDs', async () => {
    const record = { _id: id, title: 'Demo reel', endorsements: 0 };
    const sort = vi.fn(() => ({ lean: async () => [record] }));
    const app = createApp({ Reel: { find: () => ({ sort }), findById: () => ({ lean: async () => record }) } });
    expect((await request(app).get('/api/v2/reels')).body).toEqual([record]);
    expect(sort).toHaveBeenCalledWith({ position: 1, _id: 1 });
    expect((await request(app).get(`/api/v2/reels/${id}`)).body._id).toBe(id);
  });
  it('returns 400 for malformed IDs and 404 for missing documents', async () => {
    const app = createApp({ Reel: { findById: () => ({ lean: async () => null }) } });
    expect((await request(app).get('/api/v2/reels/not-an-id')).status).toBe(400);
    expect((await request(app).get(`/api/v2/reels/${id}`)).status).toBe(404);
  });
});
