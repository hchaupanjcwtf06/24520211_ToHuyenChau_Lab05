export function loadConfig(env = process.env) {
  const port = Number(env.PORT || 3003);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  const mongodbUri = env.MONGODB_URI || 'mongodb://127.0.0.1:27019/lab05_exercise2?replicaSet=lab05ex2';
  if (!/^mongodb(?:\+srv)?:\/\//.test(mongodbUri)) throw new Error('Invalid MONGODB_URI');
  return { port, host:'127.0.0.1', mongodbUri,
    mongoBinary:env.MONGOD_BIN || (process.platform === 'win32' ? 'C:/Program Files/MongoDB/Server/8.3/bin/mongod.exe' : 'mongod'),
    pusher:{appId:env.PUSHER_APP_ID,key:env.PUSHER_KEY,secret:env.PUSHER_SECRET,cluster:env.PUSHER_CLUSTER,useTLS:true},
    firebaseProjectId:env.FIREBASE_PROJECT_ID, firebaseCredentials:env.GOOGLE_APPLICATION_CREDENTIALS };
}
