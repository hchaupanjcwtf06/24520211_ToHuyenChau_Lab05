import { useEffect,useRef } from 'react';
import { useChatDispatch,useServices } from '../state/contexts.js';
import { channelName } from '../../shared/rooms.js';
export function useRealtimeRoom(roomId){
 const dispatch=useChatDispatch(),services=useServices();const servicesRef=useRef(services);
 useEffect(()=>{
  let active=true,controller;const {api,connect}=servicesRef.current;
  const client=connect(),name=channelName(roomId),channel=client.subscribe(name);
  function status(value){if(active)dispatch({type:'room/status',roomId,status:value});}
  function synchronize(){controller?.abort();const requestController=new AbortController();controller=requestController;dispatch({type:'room/loading',roomId});status('connected');api.history(roomId,requestController.signal).then(messages=>{if(active&&!requestController.signal.aborted)dispatch({type:'room/snapshot',roomId,messages});}).catch(error=>{if(active&&!requestController.signal.aborted&&error.name!=='AbortError')dispatch({type:'room/error',roomId,error:error.message});});}
  channel.bind('pusher:subscription_succeeded',synchronize);
  channel.bind('pusher:subscription_error',()=>{status('error');dispatch({type:'room/error',roomId,error:'Không thể xác thực phòng. Kiểm tra cấu hình hoặc đăng nhập lại.'});});
  channel.bind('chat-message',message=>{if(active&&message?.roomId===roomId)dispatch({type:'message/received',roomId,messages:[message]});});
  client.connection.bind('state_change',({current})=>status(current==='connected'?'connecting':current));
  client.connection.bind('error',()=>status('error'));
  return ()=>{active=false;controller?.abort();channel.unbind_all();client.unsubscribe(name);client.connection.unbind_all();client.disconnect();};
 },[roomId,dispatch]);
}
