import { detectWebMcp } from './capabilities.js';

export function registerTools(tools,{capability=detectWebMcp(),onStatus=()=>{}}={}) {
  if(!capability.supported){onStatus({phase:'unsupported',reason:capability.reason,mode:capability.mode});return {ready:Promise.resolve(false),dispose:()=>{}};}
  const registration=new AbortController(),registered=[];let disposed=false;
  function cleanup(){registration.abort();if(capability.mode==='legacy')for(const name of registered.splice(0))capability.context.unregisterTool(name);}
  const ready=(async()=>{
    try{
      for(const tool of tools){
        if(disposed)return false;
        const definition=capability.mode==='legacy'?{...tool,parameters:tool.inputSchema,readOnlyHint:tool.annotations?.readOnlyHint}:tool;
        await capability.context.registerTool(definition,{signal:registration.signal});
        if(capability.mode==='legacy'){registered.push(tool.name);if(disposed){cleanup();return false;}}
      }
      if(disposed)return false;onStatus({phase:'ready',mode:capability.mode,names:tools.map(tool=>tool.name)});return true;
    }catch{cleanup();if(!disposed)onStatus({phase:'error',mode:capability.mode,reason:'Không thể đăng ký công cụ. Hãy tải lại trang.'});return false;}
  })();
  return {ready,dispose:()=>{if(disposed)return;disposed=true;cleanup();}};
}
