// @vitest-environment jsdom
import {render,screen,fireEvent,cleanup,waitFor} from '@testing-library/react';
import {afterEach,expect,it,vi} from 'vitest';
import {ChatProvider} from '../src/state/ChatProvider.jsx';
import {Composer} from '../src/components/Composer.jsx';
afterEach(cleanup);
it('prevents duplicate sends while pending and preserves drafts on errors',async()=>{let reject;const send=vi.fn(()=>new Promise((_resolve,r)=>{reject=r;}));render(<ChatProvider services={{api:{send}}}><Composer roomId="appeal"/></ChatProvider>);fireEvent.change(screen.getByLabelText('Tin nhắn của bạn'),{target:{value:'draft'}});fireEvent.click(screen.getByRole('button',{name:/Gửi tin/}));expect(screen.getByRole('button',{name:/Đang gửi/}).disabled).toBe(true);reject(new Error('offline'));await waitFor(()=>expect(screen.getByRole('alert').textContent).toBe('offline'));expect(screen.getByLabelText('Tin nhắn của bạn').value).toBe('draft');expect(send).toHaveBeenCalledTimes(1);});
