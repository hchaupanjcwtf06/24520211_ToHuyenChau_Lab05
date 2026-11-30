// @vitest-environment jsdom
import { act } from 'react';
import { render,screen,fireEvent,cleanup } from '@testing-library/react';
import { afterEach,expect,it } from 'vitest';
import { createApprovalController } from '../src/agent/approval.js';
import { ApprovalDialog } from '../src/components/ApprovalDialog.jsx';
afterEach(cleanup);
it('previews exact room/text, defaults focus to deny and ignores synthetic approval',async()=>{const controller=createApprovalController();render(<ApprovalDialog controller={controller}/>);let promise;act(()=>{promise=controller.requestUserInteraction({roomId:'appeal',message:'<img onerror=attack()>'});});expect(screen.getByText('Community Appeal Hub')).toBeDefined();expect(screen.getByText('<img onerror=attack()>')).toBeDefined();expect(document.activeElement).toBe(screen.getByRole('button',{name:'Từ chối'}));fireEvent.click(screen.getByRole('button',{name:'Đồng ý và gửi'}));expect(controller.getSnapshot()).not.toBeNull();await act(async()=>controller.dispose());expect(await promise).toBe(false);});
