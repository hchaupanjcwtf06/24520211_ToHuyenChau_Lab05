import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../server/app.js';
const id = '100000000000000000000009';
describe('API failure contracts', () => {
  it('returns 404 for missing endorsement and 400 for invalid IDs', async () => {
    const app = createApp({ Reel: { findByIdAndUpdate: async () => null } });
    expect((await request(app).patch(`/api/v2/reels/${id}/endorse`)).status).toBe(404);
    expect((await request(app).patch('/api/v2/reels/bad/endorse')).status).toBe(400);
  });
  it('lets Express 5 catch rejected async handlers without leaking internals', async () => {
    const app = createApp({ Reel: { findByIdAndUpdate: async () => { throw new Error('private connection details'); } } });
    const result = await request(app).patch(`/api/v2/reels/${id}/endorse`);
    expect(result.status).toBe(500);
    expect(result.body).toEqual({ error: 'Internal server error' });
  });
  it('returns JSON errors for malformed JSON, oversized payloads and unknown routes', async () => {
    const app = createApp();
    expect((await request(app).patch(`/api/v2/reels/${id}/endorse`).type('json').send('{')).status).toBe(400);
    expect((await request(app).patch(`/api/v2/reels/${id}/endorse`).send({ value: 'x'.repeat(20000) })).status).toBe(413);
    const missing = await request(app).get('/api/not-found');
    expect(missing.status).toBe(404);
    expect(missing.type).toMatch(/json/);
  });
});
