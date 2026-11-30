import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
const { MongoClient }=mongoose.mongo;
import { loadConfig } from '../server/config.js';

export async function ensureReplicaSet(config=loadConfig()) {
  const url=new URL(config.mongodbUri);
  if(url.hostname!=='127.0.0.1'||url.port!=='27020') throw new Error('Local launcher only manages 127.0.0.1:27020');
  const direct='mongodb://127.0.0.1:27020/?directConnection=true';
  let child;
  async function connect(){const client=new MongoClient(direct,{serverSelectionTimeoutMS:500});try{await client.connect();return client;}catch{await client.close();return null;}}
  let client=await connect();
  if(!client){
    const directory=path.resolve('.local-data/mongo');fs.mkdirSync(directory,{recursive:true});
    child=spawn(config.mongoBinary,['--replSet','lab05ex3','--bind_ip','127.0.0.1','--port','27020','--dbpath',directory],{windowsHide:true,stdio:'ignore'});
    child.on('error',()=>{});
    for(let i=0;i<60&&!client;i++){await new Promise(r=>setTimeout(r,250));client=await connect();}
    if(!client){child.kill();throw new Error('MongoDB did not start; verify MONGOD_BIN and port 27020');}
  }
  try{
    let status;
    try{status=await client.db('admin').command({replSetGetStatus:1});}catch(error){if(error.code!==94)throw error;await client.db('admin').command({replSetInitiate:{_id:'lab05ex3',members:[{_id:0,host:'127.0.0.1:27020'}]}});}
    if(status&&status.set!=='lab05ex3')throw new Error('Existing MongoDB has a different replica-set name');
    for(let i=0;i<80;i++){if((await client.db('admin').command({hello:1})).isWritablePrimary)return {close:async()=>{if(child){child.kill();await new Promise(r=>child.once('exit',r));}}};await new Promise(r=>setTimeout(r,250));}
    throw new Error('Replica-set primary election timed out');
  }catch(error){child?.kill();throw error;}finally{await client.close();}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const database=await ensureReplicaSet();console.log('Exercise 3 replica set ready at 127.0.0.1:27020');
  for(const signal of ['SIGINT','SIGTERM'])process.once(signal,async()=>{await database.close();process.exit(0);});
  setInterval(()=>{},60_000);
}
