import { expect,it,vi } from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import { replicaSet } from './helpers/mongo.js';
import { messageModel } from '../server/message.js';
import { createApp } from '../server/app.js';
import { startMessageStream } from '../server/stream.js';
it('persists concurrent HTTP posts and broadcasts every insert exactly once in the healthy stream',async()=>{
 const rs=await replicaSet();const connection=await mongoose.createConnection(rs.getUri()).asPromise();const Message=messageModel(connection);await Message.init();const trigger=vi.fn().mockResolvedValue({});const stream=await startMessageStream({Message,pusher:{trigger}});
 try{const app=createApp({Message,verifyToken:async()=>({uid:'verified',name:'User'}),pusher:{}});const responses=await Promise.all(Array.from({length:25},(_,i)=>request(app).post('/api/rooms/appeal/messages').auth('fixture',{type:'bearer'}).send({text:`message ${i}`})));expect(responses.every(r=>r.status===201)).toBe(true);await vi.waitFor(()=>expect(trigger).toHaveBeenCalledTimes(25),{timeout:5000});expect(new Set(trigger.mock.calls.map(call=>call[2]._id)).size).toBe(25);expect(await Message.countDocuments()).toBe(25);}finally{await stream.close();await connection.close();await rs.stop();}
});
