// @vitest-environment jsdom
import { act } from 'react';
import { render,cleanup } from '@testing-library/react';
import { afterEach,expect,it,vi } from 'vitest';
import { ChatProvider } from '../src/state/ChatProvider.jsx';
import { useChatDispatch } from '../src/state/contexts.js';
import { useRealtimeRoom } from '../src/hooks/useRealtimeRoom.js';
afterEach(cleanup);
it('keeps one client across 25 message updates and cleans up room changes/unmount',async()=>{
 const clients=[];let dispatch;
 const services={api:{history:async()=>[]},connect:vi.fn(()=>{const handlers={};const channel={bind:(name,fn)=>{handlers[name]=fn;},unbind_all:vi.fn()};const client={handlers,channel,subscribe:vi.fn(()=>channel),unsubscribe:vi.fn(),disconnect:vi.fn(),connection:{bind:vi.fn(),unbind_all:vi.fn()}};clients.push(client);return client;})};
 function Probe({roomId}){dispatch=useChatDispatch();useRealtimeRoom(roomId);return null;}
 const view=render(<ChatProvider services={services}><Probe roomId="appeal"/></ChatProvider>);
 await act(async()=>clients[0].handlers['pusher:subscription_succeeded']());
 for(let i=0;i<25;i++)act(()=>clients[0].handlers['chat-message']({_id:String(i),roomId:'appeal',senderName:'User',text:'hi',createdAt:new Date().toISOString()}));
 expect(services.connect).toHaveBeenCalledTimes(1);
 act(()=>dispatch({type:'room/select',roomId:'tactical'}));view.rerender(<ChatProvider services={services}><Probe roomId="tactical"/></ChatProvider>);
 expect(services.connect).toHaveBeenCalledTimes(2);expect(clients[0].channel.unbind_all).toHaveBeenCalledTimes(1);expect(clients[0].unsubscribe).toHaveBeenCalledWith('private-room-appeal');expect(clients[0].disconnect).toHaveBeenCalledTimes(1);
 view.unmount();expect(clients[1].disconnect).toHaveBeenCalledTimes(1);
});
