export function loadConfig(env = process.env) {
  const port = Number(env.PORT ?? 3002);
  const mongodbUri = (env.MONGODB_URI ?? 'mongodb://127.0.0.1:27018/lab05_exercise1').trim();
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535');
  if (!/^mongodb(?:\+srv)?:\/\//.test(mongodbUri)) throw new Error('MONGODB_URI must use mongodb:// or mongodb+srv://');
  return {
    port, mongodbUri, host: '127.0.0.1',
    mongoBinary: env.MONGOD_BIN || (process.platform === 'win32' ? 'C:/Program Files/MongoDB/Server/8.3/bin/mongod.exe' : 'mongod'),
  };
}
