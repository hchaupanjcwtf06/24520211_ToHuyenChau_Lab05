// @vitest-environment jsdom
import { act } from 'react';
import { render,screen,cleanup } from '@testing-library/react';
import { afterEach,expect,it } from 'vitest';
import { ChatProvider } from '../src/state/ChatProvider.jsx';
import { useChatState } from '../src/state/contexts.js';
import { useRealtimeRoom } from '../src/hooks/useRealtimeRoom.js';
afterEach(cleanup);
it('ignores an aborted older reconnect snapshot even if transport resolves it',async()=>{
 const pending=[],handlers={};const services={api:{history:()=>new Promise(resolve=>pending.push(resolve))},connect:()=>({subscribe:()=>({bind:(name,fn)=>{handlers[name]=fn;},unbind_all:()=>{}}),connection:{bind:()=>{},unbind_all:()=>{}},unsubscribe:()=>{},disconnect:()=>{}})};
 function Probe(){useRealtimeRoom('appeal');const state=useChatState();return <p>{state.messages.appeal.map(m=>m.text).join(',')} {state.loading?'loading':'ready'}</p>;}
 render(<ChatProvider services={services}><Probe/></ChatProvider>);
 act(()=>handlers['pusher:subscription_succeeded']());act(()=>handlers['pusher:subscription_succeeded']());
 await act(async()=>pending[0]([{_id:'stale',roomId:'appeal',senderName:'User',text:'old',createdAt:new Date().toISOString()}]));expect(screen.queryByText(/old/)).toBeNull();expect(screen.getByText(/loading/)).toBeDefined();
 await act(async()=>pending[1]([]));expect(screen.getByText(/ready/)).toBeDefined();
});
