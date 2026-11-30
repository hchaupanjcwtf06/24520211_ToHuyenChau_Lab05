import { spawnSync } from 'node:child_process';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import { loadConfig } from '../../server/config.js';

export async function startTestMongo() {
  const systemBinary = loadConfig().mongoBinary;
  const version = spawnSync(systemBinary, ['--version'], { encoding: 'utf8', windowsHide: true }).stdout?.match(/db version v([\d.]+)/)?.[1];
  if (!version) throw new Error('Install MongoDB and set MONGOD_BIN; tests require a real local mongod executable.');
  return MongoMemoryServer.create({ binary: { systemBinary, version }, instance: { dbName: 'lab05_ex1_test', ip: '127.0.0.1' } });
}
