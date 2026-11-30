import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('empty results and recovery', () => {
  it('announces zero results, keeps safe bounds and resets all filters without losing page size', () => {
    render(<App />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Hồ sơ mỗi trang' }), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'TanVuu', exact: true }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Vòng đấu' }), { target: { value: 'finals' } });
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'no-matching-record' } });
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByRole('heading', { name: 'Chưa tìm thấy hồ sơ phù hợp' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('0 hồ sơ');
    expect(screen.getByRole('button', { name: 'Trang trước' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Trang sau' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Đặt lại bộ lọc/ }));
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.getByRole('combobox', { name: 'Vòng đấu' })).toHaveValue('all');
    expect(screen.getByRole('combobox', { name: 'Hồ sơ mỗi trang' })).toHaveValue('3');
    expect(screen.getByRole('button', { name: 'Tất cả', exact: true })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
});
