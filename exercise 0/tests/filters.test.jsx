import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { useAppState } from '../src/context/useAppContext.js';
import { EvidenceFilters } from '../src/components/EvidenceFilters.jsx';
import { initialState } from '../src/state/initialState.js';

function StateProbe() {
  const state = useAppState();
  return <output aria-label="source state">{JSON.stringify(state)}</output>;
}

describe('accessible evidence controls', () => {
  it('connects search, stage and pressed player controls to source state', () => {
    render(<AppProvider startingState={{ ...initialState, currentPage: 2 }}><EvidenceFilters /><StateProbe /></AppProvider>);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Tìm kiếm hồ sơ' }), { target: { value: 'erangel' } });
    fireEvent.change(screen.getByRole('combobox', { name: 'Vòng đấu' }), { target: { value: 'finals' } });
    fireEvent.click(screen.getByRole('button', { name: 'Himass', exact: true }));
    expect(screen.getByRole('button', { name: 'Himass', exact: true })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Tất cả', exact: true })).toHaveAttribute('aria-pressed', 'false');
    const state = JSON.parse(screen.getByLabelText('source state').textContent);
    expect(state).toMatchObject({ searchQuery: 'erangel', stage: 'finals', filterTag: 'himass', currentPage: 1 });
  });
});
