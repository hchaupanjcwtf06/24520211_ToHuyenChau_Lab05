export function createApprovalController({timeoutMs=120000}={}) {
 let pending=null,resolvePending,timer,abortHandler,signal,disposed=false,nextId=0;const listeners=new Set();
 function emit(){for(const listener of listeners)listener();}
 function settle(id,approved){if(!pending||pending.id!==id)return false;const resolve=resolvePending;clearTimeout(timer);signal?.removeEventListener('abort',abortHandler);pending=null;resolvePending=null;emit();resolve(approved===true);return true;}
 return {
  subscribe:listener=>{listeners.add(listener);return ()=>listeners.delete(listener);},getSnapshot:()=>pending,
  requestUserInteraction:details=>{
   if(disposed||pending||details.signal?.aborted)return Promise.resolve(false);
   const id=++nextId;pending=Object.freeze({id,roomId:details.roomId,message:details.message,reason:details.reason});signal=details.signal;
   const promise=new Promise(resolve=>{resolvePending=resolve;});abortHandler=()=>settle(id,false);signal?.addEventListener('abort',abortHandler,{once:true});timer=setTimeout(()=>settle(id,false),timeoutMs);emit();return promise;
  },
  decide:settle,
  activate:()=>{disposed=false;},
  dispose:()=>{disposed=true;if(pending)settle(pending.id,false);listeners.clear();},
 };
}
