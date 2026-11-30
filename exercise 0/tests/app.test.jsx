import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('Exercise 0 entry point', () => {
  it('renders the archive heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Kho tư liệu.' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Điều hướng chính' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Evidence.*ARCHIVE \/ 05/i })).toHaveAttribute('href', './');
  });

  it('switches workspace views through reducer actions', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Hướng dẫn/ }));
    expect(screen.getByRole('heading', { name: 'Mỗi góc nhìn, một tư liệu.' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Hướng dẫn/ })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: /Kho tư liệu/ }));
    expect(screen.getByRole('heading', { name: 'Kho tư liệu.' })).toBeInTheDocument();
  });
});
