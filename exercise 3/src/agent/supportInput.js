import { validRoom,rooms } from '../../shared/rooms.js';

export const supportSchema=Object.freeze({type:'object',additionalProperties:false,required:['roomId','message'],properties:{roomId:{type:'string',enum:rooms.map(room=>room.id)},message:{type:'string',minLength:1,maxLength:2000,description:'Exact message the human must approve before sending.'}}});

export function validateSupportInput(input) {
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.getPrototypeOf(input)!==Object.prototype)throw new Error('Input must be an object.');
 if(Object.keys(input).some(key=>!['roomId','message'].includes(key))||!validRoom(input.roomId))throw new Error('Unknown field or room.');
 if(typeof input.message!=='string'||!input.message.trim()||input.message.trim().length>2000)throw new Error('Message must contain 1–2000 characters.');
 return Object.freeze({roomId:input.roomId,message:input.message.trim()});
}
