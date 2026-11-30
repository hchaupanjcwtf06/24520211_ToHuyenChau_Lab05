import { expect,it } from 'vitest';
import mongoose from 'mongoose';
import { replicaSet } from './helpers/mongo.js';
it('elects a real local replica-set primary',async()=>{const rs=await replicaSet();const client=new mongoose.mongo.MongoClient(rs.getUri());try{await client.connect();expect((await client.db('admin').command({hello:1})).isWritablePrimary).toBe(true);}finally{await client.close();await rs.stop();}});
