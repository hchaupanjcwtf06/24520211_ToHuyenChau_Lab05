import { startTestMongo } from './mongo.js';
import { connectDatabase, disconnectDatabase } from '../../server/database.js';
import { EvidenceReel } from '../../server/models/EvidenceReel.js';
import { seedReels } from '../../server/seed.js';
import { createApp } from '../../server/app.js';
export async function openDatabaseFixture() {
  const mongo = await startTestMongo();
  try { await connectDatabase(mongo.getUri()); await EvidenceReel.init(); await seedReels(); }
  catch (error) { await disconnectDatabase(); await mongo.stop(); throw error; }
  return { app: createApp(), stop: async () => { await disconnectDatabase(); await mongo.stop(); } };
}
