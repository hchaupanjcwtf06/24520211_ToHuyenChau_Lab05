import mongoose from 'mongoose';
import { rooms } from '../shared/rooms.js';
const schema=new mongoose.Schema({
  roomId:{type:String,required:true,enum:rooms.map(room=>room.id),index:true},
  senderUid:{type:String,required:true,maxlength:128},
  senderName:{type:String,required:true,maxlength:120},
  role:{type:String,enum:['member','moderator'],required:true},
  text:{type:String,required:true,trim:true,minlength:1,maxlength:2000},
},{timestamps:true,versionKey:false});
schema.index({roomId:1,createdAt:1,_id:1});
export const messageModel=connection=>connection.models.Message||connection.model('Message',schema);
export function messageDTO(document){const value=document.toObject?document.toObject():document;return {_id:String(value._id),roomId:value.roomId,senderUid:value.senderUid,senderName:value.senderName,role:value.role,text:value.text,createdAt:new Date(value.createdAt).toISOString(),updatedAt:new Date(value.updatedAt).toISOString()};}
