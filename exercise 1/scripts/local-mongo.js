import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadConfig } from '../server/config.js';

export async function launchLocalMongo() {
  const dataPath = fileURLToPath(new URL('../.local-data/mongodb/', import.meta.url));
  await mkdir(dataPath, { recursive: true });
  const child = spawn(loadConfig().mongoBinary, ['--bind_ip', '127.0.0.1', '--port', '27018', '--dbpath', dataPath,
    '--logpath', `${dataPath}/mongod.log`, '--logappend'], { stdio: 'ignore', windowsHide: true });
  child.on('error', () => { console.error('mongod could not start. Set MONGOD_BIN to its installed executable.'); });
  return child;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const child = await launchLocalMongo();
  console.info('Project-local MongoDB requested at 127.0.0.1:27018. Logs: .local-data/mongodb/mongod.log');
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => child.kill());
  child.on('exit', code => { process.exitCode = code || 0; });
}
