// @vitest-environment jsdom
import { act,StrictMode } from 'react';
import { render,waitFor,cleanup } from '@testing-library/react';
import { afterEach,expect,it,vi } from 'vitest';
import { ChatProvider } from '../src/state/ChatProvider.jsx';
import { useSupportMcp } from '../src/hooks/useSupportMcp.js';
afterEach(cleanup);
it('cancels pending approval and rejects held tool callbacks after changing rooms',async()=>{
 const context={registerTool:vi.fn()},api={send:vi.fn()};Object.defineProperty(document,'modelContext',{value:context,configurable:true});let controller;
 function Probe({roomId}){controller=useSupportMcp(roomId,'user').controller;return null;}
 const view=render(<ChatProvider services={{api}}><Probe roomId="appeal"/></ChatProvider>);await waitFor(()=>expect(context.registerTool).toHaveBeenCalledTimes(1));const old=context.registerTool.mock.calls[0][0];let pending;act(()=>{pending=old.execute({roomId:'appeal',message:'hi'});});await waitFor(()=>expect(controller.getSnapshot()).not.toBeNull());view.rerender(<ChatProvider services={{api}}><Probe roomId="tactical"/></ChatProvider>);expect((await pending).error).toBeDefined();expect((await old.execute({roomId:'appeal',message:'hi'})).code).toBe('UNAUTHORIZED');expect(api.send).not.toHaveBeenCalled();view.unmount();delete document.modelContext;
});
it('keeps approval usable after React StrictMode effect replay',async()=>{
 const context={registerTool:vi.fn()},api={send:vi.fn()};Object.defineProperty(document,'modelContext',{value:context,configurable:true});let controller;
 function Probe(){controller=useSupportMcp('appeal','user').controller;return null;}
 const view=render(<StrictMode><ChatProvider services={{api}}><Probe/></ChatProvider></StrictMode>);await waitFor(()=>expect(context.registerTool.mock.calls.length).toBeGreaterThanOrEqual(2));const tool=context.registerTool.mock.calls.at(-1)[0];let pending;act(()=>{pending=tool.execute({roomId:'appeal',message:'strict replay'});});await waitFor(()=>expect(controller.getSnapshot()).not.toBeNull());await act(async()=>controller.decide(controller.getSnapshot().id,false));expect((await pending).code).toBe('DENIED');view.unmount();delete document.modelContext;
});
