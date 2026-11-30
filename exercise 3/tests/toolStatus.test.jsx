// @vitest-environment jsdom
import { render,screen,cleanup } from '@testing-library/react';
import { afterEach,expect,it } from 'vitest';
import { ToolStatus } from '../src/components/ToolStatus.jsx';
afterEach(cleanup);
it('explains native readiness and unsupported-browser alternatives',()=>{const view=render(<ToolStatus status={{phase:'ready'}}/>);expect(screen.getByRole('status').textContent).toContain('có thể tra cứu');view.rerender(<ToolStatus status={{phase:'unsupported',reason:'Use direct search'}}/>);expect(screen.getByRole('status').textContent).toContain('WebMCP chưa khả dụng');expect(screen.getByText('Use direct search')).toBeDefined();});
