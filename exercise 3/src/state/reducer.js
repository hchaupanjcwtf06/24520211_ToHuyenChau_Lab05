import { validRoom } from '../../shared/rooms.js';
export const initialState={activeRoom:'appeal',messages:{appeal:[],tactical:[]},status:'connecting',loading:true,error:null};
function validMessage(message,roomId){return message&&typeof message._id==='string'&&message._id&&message.roomId===roomId&&typeof message.text==='string'&&typeof message.senderName==='string'&&!Number.isNaN(Date.parse(message.createdAt));}
function merge(current,incoming,roomId){const map=new Map(current.map(message=>[message._id,message]));for(const message of incoming)if(validMessage(message,roomId)&&!map.has(message._id))map.set(message._id,message);return [...map.values()].sort((a,b)=>Date.parse(a.createdAt)-Date.parse(b.createdAt)||a._id.localeCompare(b._id));}
export function chatReducer(state,action){
  if(!action||typeof action!=='object')return state;
  switch(action.type){
    case 'room/select':return validRoom(action.roomId)&&action.roomId!==state.activeRoom?{...state,activeRoom:action.roomId,status:'connecting',loading:true,error:null}:state;
    case 'room/status':return action.roomId===state.activeRoom?{...state,status:action.status}:state;
    case 'room/loading':return action.roomId===state.activeRoom?{...state,loading:true,error:null}:state;
    case 'room/error':return action.roomId===state.activeRoom?{...state,loading:false,error:action.error}:state;
    case 'room/snapshot':
    case 'message/received':{
      if(!validRoom(action.roomId)||!Array.isArray(action.messages))return state;
      const merged=merge(state.messages[action.roomId],action.messages,action.roomId);
      return {...state,messages:{...state.messages,[action.roomId]:merged},...(action.type==='room/snapshot'&&action.roomId===state.activeRoom?{loading:false,error:null}:{})};
    }
    default:return state;
  }
}
