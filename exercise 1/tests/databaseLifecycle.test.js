import { describe, expect, it } from 'vitest';
import mongoose from 'mongoose';
import { startTestMongo } from './helpers/mongo.js';
import { startServer } from '../server/index.js';

describe('database/server lifecycle', () => {
  it('connects before listening, reports health, closes idempotently and disconnects', async () => {
    const mongo = await startTestMongo();
    let running;
    try {
      running = await startServer({ mongodbUri: mongo.getUri(), port: 0, host: '127.0.0.1' });
      const response = await fetch(`http://127.0.0.1:${running.server.address().port}/api/health`);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ status: 'ready' });
      await Promise.all([running.close(), running.close()]);
      expect(mongoose.connection.readyState).toBe(0);
    } finally { await running?.close(); await mongo.stop(); }
  });
});
