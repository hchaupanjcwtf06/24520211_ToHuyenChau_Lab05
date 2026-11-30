import { spawn } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import mongoose from 'mongoose';
import { launchLocalMongo } from './local-mongo.js';
import { loadConfig } from '../server/config.js';
import { startServer } from '../server/index.js';
import { disconnectDatabase } from '../server/database.js';
import { seedReels } from '../server/seed.js';

export async function startWorkspace({ temporary = false } = {}) {
  const config = loadConfig();
  let mongo; let local; let running; let vite; let closing = false;
  const close = async () => {
    if (closing) return; closing = true;
    vite?.kill();
    if (running) await running.close(); else await disconnectDatabase();
    if (mongo) await mongo.stop();
    local?.kill();
  };
  try {
    if (temporary) {
      const { startTestMongo } = await import('../tests/helpers/mongo.js');
      mongo = await startTestMongo(); config.mongodbUri = mongo.getUri();
    }
    try { await mongoose.connect(config.mongodbUri, { serverSelectionTimeoutMS: 400 }); }
    catch (error) {
      if (temporary || config.mongodbUri !== 'mongodb://127.0.0.1:27018/lab05_exercise1') throw error;
      local = await launchLocalMongo();
      let ready = false;
      for (let attempt = 0; attempt < 25; attempt++) {
        if (local.exitCode !== null) throw new Error('Local MongoDB exited before readiness', { cause: error });
        try { await mongoose.connect(config.mongodbUri, { serverSelectionTimeoutMS: 300 }); ready = true; break; }
        catch { await setTimeout(100); }
      }
      if (!ready) throw new Error('Local MongoDB not ready', { cause: error });
    }
    await seedReels();
    running = await startServer(config);
    vite = spawn(process.execPath, [fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url)), '--host', '127.0.0.1', '--port', '5174', '--strictPort'],
      { cwd: fileURLToPath(new URL('../', import.meta.url)), stdio: 'inherit', windowsHide: true });
    vite.on('error', () => { console.error('Vite failed to start.'); close().catch(() => {}); process.exitCode = 1; });
    vite.on('exit', code => { if (!closing) { process.exitCode = code || 0; close().catch(() => {}); } });
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { close().catch(() => { process.exitCode = 1; }); });
    return { close };
  } catch (error) { await close(); throw error; }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startWorkspace().catch(() => { console.error('Workspace startup failed. Check MongoDB executable, ports and .env.'); process.exitCode = 1; });
}
