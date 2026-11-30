import mongoose from 'mongoose';
import { deleteApp,getApps } from 'firebase-admin/app';
import { loadConfig } from './config.js';
import { firebaseVerifier } from './auth.js';
import { createPusher } from './pusher.js';
import { messageModel } from './message.js';
import { startMessageStream } from './stream.js';
import { createApp } from './app.js';
const config=loadConfig();let connection,stream,server,closing=false;
async function close(){if(closing)return;closing=true;if(server)await new Promise(r=>server.close(r));await stream?.close();await connection?.close();await Promise.all(getApps().map(deleteApp));}
try{
  const pusher=createPusher(config),verifyToken=firebaseVerifier(config);
  connection=await mongoose.createConnection(config.mongodbUri,{serverSelectionTimeoutMS:5000}).asPromise();
  const hello=await connection.db.admin().command({hello:1});if(!hello.setName)throw new Error('MongoDB must run as a replica set for Change Streams');
  const Message=messageModel(connection);await Message.init();
  stream=await startMessageStream({Message,pusher,onError:()=>console.error('Message stream interrupted; retrying from the last published event.')});
  const app=createApp({Message,pusher,verifyToken,health:()=>({status:connection.readyState===1&&stream.health()==='ready'?'ready':'degraded',stream:stream.health()})});
  server=app.listen(config.port,config.host,()=>console.log(`Exercise 3 API: http://${config.host}:${config.port}`));
  server.on('error',async()=>{console.error('API listener failed.');await close();process.exitCode=1;});
  for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>void close().then(()=>process.exit(0)));
}catch(error){console.error(error.message);await close();process.exitCode=1;}
