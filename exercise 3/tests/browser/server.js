import tailwindcss from '@tailwindcss/vite';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import mongoose from 'mongoose';
import Pusher from 'pusher';
import { replicaSet } from '../helpers/mongo.js';
import { startBroker } from './broker.js';
import { messageModel } from '../../server/message.js';
import { createApp } from '../../server/app.js';
import { startMessageStream } from '../../server/stream.js';
const rs=await replicaSet(),connection=await mongoose.createConnection(rs.getUri()).asPromise(),Message=messageModel(connection);await Message.init();
const broker=await startBroker(),pusher=new Pusher(broker.config);
const stream=await startMessageStream({Message,pusher});
const app=createApp({Message,pusher,verifyToken:async token=>{if(token!=='browser-test-token')throw new Error('Invalid test token');return {uid:'browser-user',name:'Châu'};}});
// Test broker controls exist only in this test Vite instance.
const vite=await createServer({configFile:false,root:process.cwd(),plugins:[tailwindcss(),react(),{name:'explicit-browser-test-entry',enforce:'pre',transform(code,id){if(id.replaceAll('\\','/').endsWith('/src/main.jsx'))return `import '/tests/browser/main.jsx';`;return code;},configureServer(server){server.middlewares.use('/__test/metrics',(_req,res)=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(broker.metrics()));});server.middlewares.use('/__test/disconnect',(_req,res)=>{broker.disconnectAll();res.end('{}');});}}],server:{host:'127.0.0.1',port:5178,strictPort:true,proxy:{'/api':'http://127.0.0.1:3107'}}});
const api=app.listen(3107,'127.0.0.1');await vite.listen();console.log('Browser test app ready');
let closing=false;async function close(){if(closing)return;closing=true;await vite.close();await new Promise(r=>api.close(r));await stream.close();await broker.close();await connection.close();await rs.stop();process.exit(0);}
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>void close());
