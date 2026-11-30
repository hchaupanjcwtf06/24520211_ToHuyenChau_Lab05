import { createRoot } from 'react-dom/client';
import { App } from '../../src/App.jsx';
import { createApi } from '../../src/services/api.js';
import { createRealtime } from '../../src/services/realtime.js';
import '../../src/styles.css';
// Explicit identity double for browser acceptance, excluded from production entry.
let listener;const user={uid:'browser-user',displayName:'Châu'};
const auth={subscribe:callback=>{listener=callback;callback(user);return ()=>{listener=undefined;};},signIn:async()=>listener?.(user),signOut:async()=>listener?.(null),getToken:async()=>'browser-test-token'};
const api=createApi(auth.getToken);
const connect=createRealtime({key:'local-test-key',cluster:'mt1',transport:{wsHost:'127.0.0.1',wsPort:3108,forceTLS:false,enabledTransports:['ws'],disableStats:true}},api);
createRoot(document.getElementById('root')).render(<App services={{auth,api,connect}}/>);
