export function publicConfig(env=import.meta.env){
  const fields=['VITE_FIREBASE_API_KEY','VITE_FIREBASE_AUTH_DOMAIN','VITE_FIREBASE_PROJECT_ID','VITE_FIREBASE_APP_ID','VITE_PUSHER_KEY','VITE_PUSHER_CLUSTER'];
  const missing=fields.filter(key=>!env[key]?.trim());
  return {missing,firebase:{apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID},pusher:{key:env.VITE_PUSHER_KEY,cluster:env.VITE_PUSHER_CLUSTER}};
}
