// @vitest-environment jsdom
import { render,screen,fireEvent,cleanup } from '@testing-library/react';
import { afterEach,expect,it } from 'vitest';
import { EvidencePanel } from '../src/components/EvidencePanel.jsx';
afterEach(cleanup);
it('provides the same player/map search to human users',()=>{render(<EvidencePanel toolStatus={{phase:'ready'}}/>);fireEvent.change(screen.getByLabelText('Tuyển thủ'),{target:{value:'TanVuu'}});expect(screen.getByText('6 tư liệu phù hợp')).toBeDefined();fireEvent.change(screen.getByLabelText('Bản đồ'),{target:{value:'Erangel'}});expect(screen.getByText('2 tư liệu phù hợp')).toBeDefined();fireEvent.change(screen.getByLabelText('Tuyển thủ'),{target:{value:'<script>'}});expect(screen.getByText('0 tư liệu phù hợp')).toBeDefined();});
