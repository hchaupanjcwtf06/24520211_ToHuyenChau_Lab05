// Local protocol test double. Both Pusher SDKs are real; this is not hosted Pusher.
import http from 'node:http';
import crypto from 'node:crypto';
import { WebSocketServer } from 'ws';
export async function startBroker(port=3106){
 const clients=new Map();let nextId=0,total=0;
 const secret='local-test-secret',key='local-test-key';
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost');let body='';for await(const chunk of req)body+=chunk;
  const parameters=[...url.searchParams.entries()].filter(([name])=>name!=='auth_signature').sort(([a],[b])=>a.localeCompare(b)).map(([name,value])=>`${name}=${value}`).join('&');
  const signature=crypto.createHmac('sha256',secret).update(`${req.method}\n${url.pathname}\n${parameters}`).digest('hex');
  if(signature!==url.searchParams.get('auth_signature')||crypto.createHash('md5').update(body).digest('hex')!==url.searchParams.get('body_md5')){res.writeHead(403);res.end('{}');return;}
  const event=JSON.parse(body);for(const [socket,info] of clients)if(event.channels.some(channel=>info.channels.has(channel)))socket.send(JSON.stringify({event:event.name,data:event.data,channel:event.channels.find(channel=>info.channels.has(channel))}));
  res.setHeader('Content-Type','application/json');res.end('{}');
 });
 const sockets=new WebSocketServer({server});
 sockets.on('connection',socket=>{
  const id=`${++nextId}.1`;total++;const info={id,channels:new Set()};clients.set(socket,info);
  socket.send(JSON.stringify({event:'pusher:connection_established',data:JSON.stringify({socket_id:id,activity_timeout:120})}));
  socket.on('message',raw=>{const event=JSON.parse(raw.toString());if(event.event==='pusher:subscribe'){
   const {channel,auth}=event.data;const expected=`${key}:${crypto.createHmac('sha256',secret).update(`${id}:${channel}`).digest('hex')}`;
   if(auth!==expected){socket.send(JSON.stringify({event:'pusher:error',data:{code:4009,message:'Unauthorized'}}));return;}
   info.channels.add(channel);socket.send(JSON.stringify({event:'pusher_internal:subscription_succeeded',channel,data:'{}'}));
  }else if(event.event==='pusher:unsubscribe')info.channels.delete(event.data.channel);else if(event.event==='pusher:ping')socket.send(JSON.stringify({event:'pusher:pong',data:{}}));});
  socket.on('close',()=>clients.delete(socket));
 });
 await new Promise(resolve=>server.listen(port,'127.0.0.1',resolve));
 return {config:{appId:'local-app',key,secret,cluster:'mt1',host:'127.0.0.1',port,useTLS:false},metrics:()=>({active:clients.size,total,channels:[...clients.values()].map(client=>[...client.channels])}),disconnectAll:()=>{for(const socket of clients.keys())socket.close();},close:async()=>{for(const socket of clients.keys())socket.terminate();await new Promise(r=>sockets.close(r));await new Promise(r=>server.close(r));}};
}
