import { setTimeout } from 'node:timers/promises';
import { once } from 'node:events';
import mongoose from 'mongoose';
import { describe, expect, it } from 'vitest';
import { launchLocalMongo } from '../scripts/local-mongo.js';
describe('project-local MongoDB launcher', () => {
  it('starts a loopback-only database in ignored project storage', async () => {
    const child = await launchLocalMongo();
    const client = new mongoose.mongo.MongoClient('mongodb://127.0.0.1:27018', { serverSelectionTimeoutMS: 300 });
    try {
      let connected = false;
      for (let attempt = 0; attempt < 30; attempt++) {
        if (child.exitCode !== null) throw new Error('Project MongoDB exited before startup; check port 27018.');
        try { await client.connect(); connected = true; break; } catch { await setTimeout(100); }
      }
      expect(connected).toBe(true);
      expect((await client.db('admin').command({ ping: 1 })).ok).toBe(1);
      expect(child.spawnargs).toContain('127.0.0.1');
      expect(child.spawnargs.some(arg => arg.includes('.local-data'))).toBe(true);
    } finally {
      await client.close();
      if (child.exitCode === null) { const exited = once(child, 'exit'); child.kill(); await exited; }
    }
  });
});
