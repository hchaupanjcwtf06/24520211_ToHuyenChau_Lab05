import { supportSchema } from './supportInput.js';
import { authorizeSupportMessage } from './consent.js';
import { createRateLimit } from './rateLimit.js';

export function createSupportTool({client,api,dispatch,isAuthorized,isCurrentRoom}) {
 const allow=createRateLimit({limit:20});
 return {name:'sendSupportMessage',description:'Request explicit human approval, then post the exact approved message to the selected authenticated chat room. Never accepts model-supplied consent or sender identity.',inputSchema:supportSchema,annotations:{readOnlyHint:false,consequentialHint:true},
  execute:async(input,options={})=>{
   try{
    const authorization=await authorizeSupportMessage(input,{client,isAuthorized,isCurrentRoom,signal:options.signal,nativeClient:options});
    if(authorization.error)return authorization;
    if(!allow())return {error:'Support tool limit: 20 approved sends per minute.',code:'RATE_LIMITED'};
    const {roomId,message}=authorization.payload;
    const document=await api.send(roomId,message,options.signal);
    dispatch({type:'message/received',roomId,messages:[document]});
    return {sent:true,message:document};
   }catch(error){return {error:error.message,code:error.name==='AbortError'?'CANCELED':'ACTION_FAILED'};}
  },
 };
}
