// @vitest-environment jsdom
import {render,cleanup,waitFor} from '@testing-library/react';
import {afterEach,expect,it,vi} from 'vitest';
afterEach(cleanup);
it('unsubscribes Firebase session listener on unmount',async()=>{const {useSession}=await import('../src/hooks/useSession.js');const unsubscribe=vi.fn(),auth={subscribe:vi.fn(callback=>{callback(null);return unsubscribe;})};function Session(){useSession(auth);return null;}const view=render(<Session/>);await waitFor(()=>expect(auth.subscribe).toHaveBeenCalledTimes(1));view.unmount();expect(unsubscribe).toHaveBeenCalledTimes(1);});
