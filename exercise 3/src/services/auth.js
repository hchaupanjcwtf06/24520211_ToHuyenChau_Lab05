import { initializeApp } from 'firebase/app';
import { getAuth,GoogleAuthProvider,onIdTokenChanged,signInWithPopup,signOut } from 'firebase/auth';
export function createAuth(config){const auth=getAuth(initializeApp(config));const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});return {subscribe:(listener,onError)=>onIdTokenChanged(auth,listener,onError),signIn:()=>signInWithPopup(auth,provider),signOut:()=>signOut(auth),getToken:async()=>{if(!auth.currentUser)throw new Error('Bạn cần đăng nhập lại.');return auth.currentUser.getIdToken();}};}
