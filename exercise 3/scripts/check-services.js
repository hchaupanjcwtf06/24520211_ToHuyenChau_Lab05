import { getApps,deleteApp } from 'firebase-admin/app';
import PusherClient from 'pusher-js';
import { loadConfig } from '../server/config.js';
import { firebaseVerifier } from '../server/auth.js';
import { createPusher } from '../server/pusher.js';
const config=loadConfig(),clients=[];
try{
 if(process.env.VITE_FIREBASE_PROJECT_ID!==config.firebaseProjectId||process.env.VITE_PUSHER_KEY!==config.pusher.key||process.env.VITE_PUSHER_CLUSTER!==config.pusher.cluster)throw new Error('Browser/server project configuration does not match.');
 firebaseVerifier(config);
 const credential=getApps()[0].options.credential;const access=await credential.getAccessToken();
 console.log('Firebase Admin service-account credential: accepted by Google OAuth.');
 const provider=await fetch(`https://identitytoolkit.googleapis.com/admin/v2/projects/${encodeURIComponent(config.firebaseProjectId)}/defaultSupportedIdpConfigs/google.com`,{headers:{Authorization:`Bearer ${access.access_token}`}});
 if(!provider.ok){console.error(`Firebase Google provider check returned HTTP ${provider.status}`);process.exitCode=1;}
 else if(!(await provider.json()).enabled){console.error('Google sign-in provider is not enabled.');process.exitCode=1;}
 else console.log('Firebase Google sign-in provider: enabled. Interactive popup remains a separate check.');
 const pusher=createPusher(config),name=`private-lab05-verification-${Date.now()}`,received=[0,0];
 await Promise.all([0,1].map(index=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Hosted Pusher subscription timed out.')),20000);
  const client=new PusherClient(config.pusher.key,{cluster:config.pusher.cluster,forceTLS:true,channelAuthorization:{customHandler:({socketId,channelName},callback)=>callback(null,pusher.authorizeChannel(socketId,channelName))}});clients.push(client);
  const channel=client.subscribe(name);channel.bind('pusher:subscription_succeeded',()=>{clearTimeout(timer);resolve();});channel.bind('verification',()=>{received[index]++;});channel.bind('pusher:subscription_error',()=>{clearTimeout(timer);reject(new Error('Hosted Pusher authorization failed.'));});
 })));
 await pusher.trigger(name,'verification',{message:'Lab05 service connectivity check'});
 const deadline=Date.now()+10000;while(received.some(count=>count<1)&&Date.now()<deadline)await new Promise(r=>setTimeout(r,100));
 if(received.some(count=>count!==1))throw new Error('Hosted Pusher event did not arrive once on both authenticated SDK connections.');
 console.log('Hosted Pusher: two private SDK connections received the same real event. No chat documents created.');
}catch(error){console.error(error.message);process.exitCode=1;}finally{for(const client of clients)client.disconnect();await Promise.all(getApps().map(deleteApp));}
