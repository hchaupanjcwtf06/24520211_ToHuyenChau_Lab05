import { pathToFileURL } from 'node:url';
import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { connectDatabase, disconnectDatabase } from './database.js';

export async function startServer(config = loadConfig()) {
  await connectDatabase(config.mongodbUri);
  const server = await new Promise((resolve, reject) => {
    const listener = createApp().listen(config.port, config.host, () => resolve(listener));
    listener.once('error', reject);
  }).catch(async error => { await disconnectDatabase(); throw error; });
  let closing;
  const close = () => closing ??= (async () => {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    await disconnectDatabase();
  })();
  return { server, close };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer().then(({ close }) => {
    console.info('Reels API ready on the configured local port.');
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { close().catch(() => { process.exitCode = 1; }); });
  }).catch(() => { console.error('API startup failed. Check MongoDB and .env configuration.'); process.exitCode = 1; });
}
