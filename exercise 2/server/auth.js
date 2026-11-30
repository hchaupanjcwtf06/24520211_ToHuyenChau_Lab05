import fs from 'node:fs';
import { cert,initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
export function firebaseVerifier(config){
  if(!config.firebaseProjectId||!config.firebaseCredentials||!fs.existsSync(config.firebaseCredentials))throw new Error('Configure FIREBASE_PROJECT_ID and GOOGLE_APPLICATION_CREDENTIALS in .env');
  const credentials=JSON.parse(fs.readFileSync(config.firebaseCredentials,'utf8'));
  if(credentials.project_id!==config.firebaseProjectId)throw new Error('Firebase Admin project does not match FIREBASE_PROJECT_ID');
  const app=initializeApp({credential:cert(credentials),projectId:config.firebaseProjectId});
  return token=>getAuth(app).verifyIdToken(token,true);
}
export function requireIdentity(verifyToken){return async(req,res,next)=>{
  const token=req.headers.authorization?.match(/^Bearer ([^\s]+)$/)?.[1];
  if(!token)return res.status(401).json({error:'Sign in with Google to continue.'});
  try{const decoded=await verifyToken(token);if(typeof decoded.uid!=='string'||!decoded.uid||decoded.uid.length>128)throw new Error('Invalid identity');req.identity={uid:decoded.uid,name:(decoded.name||decoded.email||'Google member').slice(0,120),role:decoded.role==='moderator'?'moderator':'member'};next();}catch{res.status(401).json({error:'Session expired. Sign in again.'});}
};}
