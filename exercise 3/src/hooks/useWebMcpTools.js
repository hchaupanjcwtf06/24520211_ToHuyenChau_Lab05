import { useEffect,useMemo,useState } from 'react';
import { detectWebMcp } from '../agent/capabilities.js';
import { registerTools } from '../agent/registry.js';

export function useWebMcpTools(tools,providedCapability) {
  const capability=useMemo(()=>providedCapability||detectWebMcp(),[providedCapability]);
  const [status,setStatus]=useState({phase:'starting',mode:capability.mode});
  useEffect(()=>{
    const registration=registerTools(tools,{capability,onStatus:setStatus});
    return ()=>registration.dispose();
  },[tools,capability]);
  return status;
}
