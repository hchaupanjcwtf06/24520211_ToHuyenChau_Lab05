// @vitest-environment jsdom
import { render,waitFor,cleanup } from '@testing-library/react';
import { afterEach,expect,it,vi } from 'vitest';
import { useEvidenceMcp } from '../src/hooks/useEvidenceMcp.js';
afterEach(cleanup);
it('registers once across renders and aborts on unmount',async()=>{const context={registerTool:vi.fn()},capability={supported:true,mode:'current',context};function Probe({version}){const state=useEvidenceMcp(capability);return <p>{state.phase}:{version}</p>;}const view=render(<Probe version={1}/>);await waitFor(()=>expect(view.container.textContent).toBe('ready:1'));view.rerender(<Probe version={2}/>);expect(context.registerTool).toHaveBeenCalledTimes(1);const signal=context.registerTool.mock.calls[0][1].signal;view.unmount();expect(signal.aborted).toBe(true);});
