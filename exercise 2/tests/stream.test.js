import { beforeAll,afterAll,expect,it,vi } from 'vitest';
import mongoose from 'mongoose';
import { replicaSet } from './helpers/mongo.js';
import { messageModel } from '../server/message.js';
import { startMessageStream } from '../server/stream.js';
let rs,connection,Message;
beforeAll(async()=>{rs=await replicaSet();connection=await mongoose.createConnection(rs.getUri()).asPromise();Message=messageModel(connection);await Message.init();});
afterAll(async()=>{await connection?.close();await rs?.stop();});
it('broadcasts real inserted documents to their private rooms, never updates',async()=>{
  const trigger=vi.fn().mockResolvedValue({});const stream=await startMessageStream({Message,pusher:{trigger}});
  try{
    const a=await Message.create({roomId:'appeal',senderUid:'u',senderName:'User',role:'member',text:'first'});
    await Message.create({roomId:'tactical',senderUid:'u',senderName:'User',role:'member',text:'second'});
    await vi.waitFor(()=>expect(trigger).toHaveBeenCalledTimes(2),{timeout:5000});
    expect(trigger.mock.calls.map(call=>call[0])).toEqual(['private-room-appeal','private-room-tactical']);
    expect(trigger.mock.calls[0][2]._id).toBe(String(a._id));
    await Message.updateOne({_id:a._id},{$set:{text:'edited'}});await new Promise(r=>setTimeout(r,400));expect(trigger).toHaveBeenCalledTimes(2);expect(stream.health()).toBe('ready');
  }finally{await stream.close();}expect(stream.health()).toBe('closed');
});
it('replays the first real insert after a transient Pusher publication failure',async()=>{
 let failed=false;const delivered=[];
 const trigger=vi.fn(async(_channel,_event,message)=>{if(!failed){failed=true;throw new Error('Temporary Pusher outage');}delivered.push(message);});
 const stream=await startMessageStream({Message,pusher:{trigger},retryMs:20});
 try{const doc=await Message.create({roomId:'appeal',senderUid:'u',senderName:'User',role:'member',text:'must survive first failure'});await vi.waitFor(()=>expect(delivered.some(message=>message._id===String(doc._id))).toBe(true),{timeout:5000});expect(trigger).toHaveBeenCalledTimes(2);}finally{await stream.close();}
});
