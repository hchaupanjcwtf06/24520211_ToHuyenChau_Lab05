import { messageDTO } from './message.js';
import { channelName,validRoom } from '../shared/rooms.js';

// Use the native collection cursor through Mongoose: tryNext initializes the
// server-side watch before the HTTP listener accepts the first write.
export async function startMessageStream({Message,pusher,retryMs=500,onError=()=>{},open}){
  let stopped=false,cursor,resumeToken,status='starting',retryTimer,wake;
  const pipeline=[{$match:{operationType:'insert','fullDocument.roomId':{$in:['appeal','tactical']}}}];
  const openCursor=()=>open?open(pipeline,resumeToken):Message.collection.watch(pipeline,{maxAwaitTimeMS:200,...(resumeToken?{resumeAfter:resumeToken}:{})});
  async function deliver(event){
    if(event?.operationType==='insert'&&validRoom(event.fullDocument.roomId))await pusher.trigger(channelName(event.fullDocument.roomId),'chat-message',messageDTO(event.fullDocument));
    if(event?._id)resumeToken=event._id;
  }
  async function read(){const event=await cursor.tryNext();await deliver(event);if(!event&&cursor.resumeToken)resumeToken=cursor.resumeToken;}
  async function connect(){cursor=openCursor();await read();status='ready';}
  try{await connect();}catch(error){await cursor?.close().catch(()=>{});throw error;}
  const finished=(async()=>{
    while(!stopped){
      try{await read();if(!stopped)status='ready';}
      catch(error){
        if(stopped)break;status='reconnecting';onError(error);
        await cursor.close().catch(()=>{});
        while(!stopped){
          await new Promise(resolve=>{wake=resolve;retryTimer=setTimeout(resolve,retryMs);});wake=undefined;
          if(stopped)break;
          try{await connect();break;}catch(retryError){onError(retryError);await cursor?.close().catch(()=>{});}
        }
      }
    }
  })();
  return {health:()=>status,close:async()=>{stopped=true;status='closed';clearTimeout(retryTimer);wake?.();await cursor.close();await finished;}};
}
