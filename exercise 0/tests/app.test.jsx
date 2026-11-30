import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('Exercise 0 entry point', () => {
  it('renders the archive heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Evidence Archive' })).toBeInTheDocument();
  });
});
