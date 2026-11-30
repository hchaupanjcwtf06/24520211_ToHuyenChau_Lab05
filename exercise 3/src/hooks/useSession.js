import { useEffect,useState } from 'react';
export function useSession(auth){const [session,setSession]=useState({loading:true,user:null,error:null});useEffect(()=>auth.subscribe(user=>setSession({loading:false,user,error:null}),()=>setSession({loading:false,user:null,error:'Không thể kiểm tra phiên Google. Hãy đăng nhập lại.'})),[auth]);return session;}
