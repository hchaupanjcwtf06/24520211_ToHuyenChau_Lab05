import {expect,it,vi} from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import {replicaSet} from './helpers/mongo.js';
import {messageModel} from '../server/message.js';
import {createApp} from '../server/app.js';
import {startMessageStream} from '../server/stream.js';
import {createSupportTool} from '../src/agent/supportTool.js';
it('an approved tool persists once with verified sender identity and survives first-broadcast failure',async()=>{
 const rs=await replicaSet(),connection=await mongoose.createConnection(rs.getUri()).asPromise(),Message=messageModel(connection);await Message.init();let failed=false;const received=[];const trigger=vi.fn(async(_channel,_event,doc)=>{if(!failed){failed=true;throw new Error('Temporary broadcast interruption');}received.push(doc);});const stream=await startMessageStream({Message,pusher:{trigger},retryMs:20});
 try{
  const app=createApp({Message,verifyToken:async token=>{if(token!=='verified-fixture')throw new Error('Invalid');return {uid:'trusted-user',name:'Verified user'};}});
  const send=vi.fn(async(roomId,text)=>{const response=await request(app).post(`/api/rooms/${roomId}/messages`).auth('verified-fixture',{type:'bearer'}).send({text});expect(response.status).toBe(201);return response.body;});
  let approved=false;const tool=createSupportTool({client:{requestUserInteraction:async()=>approved},api:{send},dispatch:()=>{},isAuthorized:()=>true,isCurrentRoom:()=>true});
  expect((await tool.execute({roomId:'appeal',message:'approved exact payload'})).code).toBe('DENIED');expect(await Message.countDocuments()).toBe(0);expect(send).not.toHaveBeenCalled();
  approved=true;const result=await tool.execute({roomId:'appeal',message:'approved exact payload'});expect(result.sent).toBe(true);expect(result.message.senderUid).toBe('trusted-user');await vi.waitFor(()=>expect(received.some(doc=>doc._id===result.message._id)).toBe(true),{timeout:5000});expect(await Message.countDocuments()).toBe(1);expect(send).toHaveBeenCalledTimes(1);expect(trigger).toHaveBeenCalledTimes(2);
 }finally{await stream.close();await connection.close();await rs.stop();}
});
