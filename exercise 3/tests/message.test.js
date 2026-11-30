import { expect,it } from 'vitest';
import mongoose from 'mongoose';
import { messageModel,messageDTO } from '../server/message.js';
const Message=messageModel(mongoose);
const fields={roomId:'appeal',senderUid:'uid1',senderName:'Chau',role:'member',text:' hello '};
it('validates structured messages and trims text',()=>{const doc=new Message(fields);expect(doc.validateSync()).toBeUndefined();expect(doc.text).toBe('hello');for(const patch of [{roomId:'unknown'},{text:' '},{text:'a'.repeat(2001)},{role:'admin'},{senderUid:''}])expect(new Message({...fields,...patch}).validateSync()).toBeDefined();});
it('serializes stable string document IDs and dates',()=>{const doc=new Message({...fields,createdAt:new Date(0),updatedAt:new Date(0)});expect(messageDTO(doc)).toMatchObject({_id:String(doc._id),createdAt:'1970-01-01T00:00:00.000Z'});});
