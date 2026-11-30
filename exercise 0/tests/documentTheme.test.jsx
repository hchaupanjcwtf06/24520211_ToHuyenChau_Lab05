import { StrictMode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { ThemeToggle } from '../src/components/ThemeToggle.jsx';

describe('document theme synchronization', () => {
  it('survives StrictMode replay, updates DOM, and restores the previous attribute', () => {
    document.documentElement.dataset.theme = 'existing-theme';
    const { unmount } = render(<StrictMode><AppProvider><ThemeToggle /></AppProvider></StrictMode>);
    expect(document.documentElement.dataset.theme).toBe('dark');
    fireEvent.click(screen.getByRole('button', { name: 'Đổi giao diện sáng/tối' }));
    expect(document.documentElement.dataset.theme).toBe('light');
    unmount();
    expect(document.documentElement.dataset.theme).toBe('existing-theme');
    document.documentElement.removeAttribute('data-theme');
  });

  it('removes the attribute on unmount if none existed before mounting', () => {
    document.documentElement.removeAttribute('data-theme');
    const { unmount } = render(<AppProvider><ThemeToggle /></AppProvider>);
    expect(document.documentElement.dataset.theme).toBe('dark');
    unmount();
    expect(document.documentElement).not.toHaveAttribute('data-theme');
  });
});
