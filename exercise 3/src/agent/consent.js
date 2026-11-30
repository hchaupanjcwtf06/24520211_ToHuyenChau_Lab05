import { validateSupportInput } from './supportInput.js';

export function createConsentClient(controller) {
 return {requestUserInteraction:async(details,nativeClient)=>{
  if(details.signal?.aborted)return false;
  if(typeof nativeClient?.requestUserInteraction==='function'){
   const nativeDecision=await nativeClient.requestUserInteraction({reason:details.reason,type:'confirm',prompt:details.message});
   if(nativeDecision===false)return false;
  }
  return controller.requestUserInteraction(details);
 }};
}

export async function authorizeSupportMessage(input,{client,isAuthorized,isCurrentRoom,signal,nativeClient}) {
 const payload=validateSupportInput(input);
 if(signal?.aborted)return {error:'Action canceled.',code:'CANCELED'};
 if(!isAuthorized())return {error:'Sign in before requesting a message.',code:'UNAUTHORIZED'};
 if(!isCurrentRoom(payload.roomId))return {error:'Select the destination room before requesting approval.',code:'ROOM_CHANGED'};
 const approved=await client.requestUserInteraction({...payload,signal,reason:'Confirm sending the exact support message to this public room.'},nativeClient);
 if(approved!==true)return {error:'Human approval was denied or canceled. No message sent.',code:'DENIED'};
 if(signal?.aborted||!isAuthorized()||!isCurrentRoom(payload.roomId))return {error:'Session or room changed. No message sent.',code:'STALE_APPROVAL'};
 return {payload};
}
