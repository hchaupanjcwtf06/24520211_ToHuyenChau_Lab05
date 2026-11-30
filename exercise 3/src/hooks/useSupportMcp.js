import { useEffect,useMemo } from 'react';
import { createSupportScope } from '../agent/supportScope.js';
import { useChatDispatch,useServices } from '../state/contexts.js';
import { useWebMcpTools } from './useWebMcpTools.js';

export function useSupportMcp(roomId,userId) {
 const dispatch=useChatDispatch(),{api}=useServices();
 const scope=useMemo(()=>createSupportScope({api,dispatch,roomId,userId}),[roomId,userId,api,dispatch]);
 useEffect(()=>{scope.activate();return ()=>scope.deactivate();},[scope]);
 const status=useWebMcpTools(scope.tools);
 return {controller:scope.controller,status};
}
