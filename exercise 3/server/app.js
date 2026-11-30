import express from 'express';
import { requireIdentity } from './auth.js';
import { messageDTO } from './message.js';
import { validRoom } from '../shared/rooms.js';
export function createApp({Message,verifyToken,pusher,health=()=>({status:'ready'})}){
  const app=express();app.disable('x-powered-by');app.use(express.json({limit:'16kb'}));app.use(express.urlencoded({extended:false,limit:'4kb'}));
  app.get('/api/health',(_req,res)=>{const state=health();res.status(state.status==='ready'?200:503).json(state);});
  app.use('/api',requireIdentity(verifyToken));
  app.param('roomId',(req,res,next,id)=>validRoom(id)?next():res.status(404).json({error:'Room not found.'}));
  app.get('/api/rooms/:roomId/messages',async(req,res)=>{const documents=await Message.find({roomId:req.params.roomId}).sort({createdAt:-1,_id:-1}).limit(100).lean();res.json(documents.reverse().map(messageDTO));});
  app.post('/api/rooms/:roomId/messages',async(req,res)=>{
    if(typeof req.body?.text!=='string'||!req.body.text.trim()||req.body.text.trim().length>2000||Object.keys(req.body).some(key=>key!=='text'))return res.status(400).json({error:'Send only text, between 1 and 2000 characters.'});
    const {uid,name,role}=req.identity;const doc=await Message.create({roomId:req.params.roomId,senderUid:uid,senderName:name,role,text:req.body.text.trim()});res.status(201).json(messageDTO(doc));
  });
  app.post('/api/pusher/auth',(req,res)=>{
    const {socket_id:socketId,channel_name:channel}=req.body||{};
    if(typeof socketId!=='string'||!/^\d+\.\d+$/.test(socketId)||typeof channel!=='string'||!channel.startsWith('private-room-')||!validRoom(channel.slice(13)))return res.status(403).json({error:'Unknown private room or socket.'});
    res.json(pusher.authorizeChannel(socketId,channel));
  });
  app.use((_req,res)=>res.status(404).json({error:'Not found.'}));
  app.use((error,_req,res,_next)=>res.status(error.status===400?400:error.status===413?413:500).json({error:error.status===400?'Invalid JSON.':error.status===413?'Request too large.':'Request failed.'}));
  return app;
}
