import { MongoMemoryReplSet } from 'mongodb-memory-server-core';
import { spawnSync } from 'node:child_process';
import { loadConfig } from '../../server/config.js';
export async function replicaSet(){
  const systemBinary=loadConfig().mongoBinary;
  const version=spawnSync(systemBinary,['--version'],{encoding:'utf8',windowsHide:true}).stdout?.match(/db version v([\d.]+)/)?.[1];
  return MongoMemoryReplSet.create({binary:{systemBinary,version},replSet:{count:1,storageEngine:'wiredTiger',ip:'127.0.0.1'}});
}
