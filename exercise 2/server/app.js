import express from 'express';
import { requireIdentity } from './auth.js';
import { messageDTO } from './message.js';
import { validRoom } from '../shared/rooms.js';
export function createApp({Message,verifyToken,health=()=>({status:'ready'})}){
  const app=express();app.disable('x-powered-by');app.use(express.json({limit:'16kb'}));app.use(express.urlencoded({extended:false,limit:'4kb'}));
  app.get('/api/health',(_req,res)=>{const state=health();res.status(state.status==='ready'?200:503).json(state);});
  app.use('/api',requireIdentity(verifyToken));
  app.param('roomId',(req,res,next,id)=>validRoom(id)?next():res.status(404).json({error:'Room not found.'}));
  app.get('/api/rooms/:roomId/messages',async(req,res)=>{const documents=await Message.find({roomId:req.params.roomId}).sort({createdAt:-1,_id:-1}).limit(100).lean();res.json(documents.reverse().map(messageDTO));});
  app.use((_req,res)=>res.status(404).json({error:'Not found.'}));
  app.use((error,_req,res,_next)=>res.status(error.status===400?400:error.status===413?413:500).json({error:error.status===400?'Invalid JSON.':error.status===413?'Request too large.':'Request failed.'}));
  return app;
}
