import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';
import { evidenceClips } from '../src/data/evidence.js';

describe('archive pagination integration', () => {
  it('moves between pages with correct disabled boundaries and preserved source order', () => {
    render(<App />);
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.getByRole('button', { name: 'Trang trước' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Trang sau' }));
    expect(screen.getByRole('button', { name: 'Trang 2', exact: true })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Trang sau' })).toBeDisabled();
    expect(screen.getByRole('heading', { name: evidenceClips[6].title })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: evidenceClips[0].title })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Trang trước' }));
    expect(screen.getByRole('heading', { name: evidenceClips[0].title })).toBeInTheDocument();
  });

  it('resets the page when page size or filters change', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Trang 2', exact: true }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Hồ sơ mỗi trang' }), { target: { value: '3' } });
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Trang 1', exact: true })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: 'Trang 4', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Himass', exact: true }));
    expect(screen.getByRole('button', { name: 'Trang 1', exact: true })).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('button', { name: 'Trang 4', exact: true })).not.toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
});
