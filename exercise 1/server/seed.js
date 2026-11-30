import { pathToFileURL } from 'node:url';
import { EvidenceReel } from './models/EvidenceReel.js';
import { reelFixtures } from './fixtures.js';
import { connectDatabase, disconnectDatabase } from './database.js';
import { loadConfig } from './config.js';

export async function seedReels(Reel = EvidenceReel) {
  for (const record of reelFixtures) {
    await Reel.updateOne({ _id: record._id }, { $setOnInsert: { ...record } }, { upsert: true, runValidators: true });
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await connectDatabase(loadConfig().mongodbUri); await seedReels(); console.info('Demo reels seeded; existing records and counters preserved.'); }
  catch { console.error('Seed failed. Check the database configuration.'); process.exitCode = 1; }
  finally { await disconnectDatabase(); }
}
