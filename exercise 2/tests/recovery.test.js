import { expect,it,vi } from 'vitest';
import { startMessageStream } from '../server/stream.js';
const event={_id:{token:1},operationType:'insert',fullDocument:{_id:'abc',roomId:'appeal',senderUid:'u',senderName:'User',role:'member',text:'retry',createdAt:new Date(),updatedAt:new Date()}};
it('reopens with the last delivered resume token after a stream failure',async()=>{
 let opens=0;const resume=[];let fail=false;
 const open=(_pipeline,token)=>{resume.push(token);opens++;return {close:vi.fn().mockResolvedValue(),tryNext:async()=>{if(opens===1&&!fail){fail=true;return event;}if(opens===1)throw new Error('connection lost');await new Promise(r=>setTimeout(r,10));return null;}};};
 const trigger=vi.fn().mockResolvedValue({}),onError=vi.fn();const stream=await startMessageStream({pusher:{trigger},open,retryMs:5,onError});
 await vi.waitFor(()=>expect(opens).toBe(2));expect(resume[1]).toEqual(event._id);expect(onError).toHaveBeenCalled();await stream.close();expect(opens).toBe(2);
});
it('replays failed publication without advancing its resume token',async()=>{
 let opens=0;let first=true;let calls=0;let emitted=false;const tokens=[];
 const trigger=vi.fn().mockImplementation(async()=>{if(first){first=false;throw new Error('Pusher unavailable');}});
 const open=(_pipeline,token)=>{tokens.push(token);opens++;return {close:async()=>{},tryNext:async()=>{await new Promise(r=>setTimeout(r,10));if(opens===1)return ++calls===1?null:event;if(!emitted){emitted=true;return event;}return null;}};};
 const stream=await startMessageStream({pusher:{trigger},open,retryMs:5});await vi.waitFor(()=>expect(trigger).toHaveBeenCalledTimes(2));await stream.close();expect(tokens).toEqual([undefined,undefined]);
});
it('closes a cursor when initial watch initialization fails',async()=>{const close=vi.fn().mockResolvedValue();await expect(startMessageStream({open:()=>({tryNext:async()=>{throw new Error('No replica set');},close})})).rejects.toThrow('No replica set');expect(close).toHaveBeenCalledTimes(1);});
