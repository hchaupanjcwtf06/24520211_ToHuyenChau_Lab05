// @vitest-environment jsdom
import { render,screen,cleanup } from '@testing-library/react';
import { afterEach,expect,it } from 'vitest';
import { MessageList } from '../src/components/MessageList.jsx';
afterEach(cleanup);
it('renders untrusted text safely with stable document keys',()=>{render(<MessageList user={{uid:'u'}} messages={[{_id:'id',senderUid:'u',senderName:'User',role:'member',text:'<img src=x onerror=alert(1)>',createdAt:new Date().toISOString()}]}/>);expect(screen.getByText('<img src=x onerror=alert(1)>')).toBeDefined();expect(document.querySelector('img')).toBeNull();expect(document.querySelector('[data-message-id="id"]')).not.toBeNull();});
