import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { useAppState } from '../src/context/useAppContext.js';
import { ThemeToggle } from '../src/components/ThemeToggle.jsx';

function ThemeReader() {
  const { theme } = useAppState();
  return <output aria-label="Current theme">{theme}</output>;
}

describe('ThemeToggle', () => {
  it('offers a named native button and dispatches theme changes', () => {
    render(<AppProvider><ThemeToggle /><ThemeReader /></AppProvider>);
    const button = screen.getByRole('button', { name: 'Đổi giao diện sáng/tối' });
    expect(screen.getByLabelText('Current theme')).toHaveTextContent('dark');
    fireEvent.click(button);
    expect(screen.getByLabelText('Current theme')).toHaveTextContent('light');
    fireEvent.click(button);
    expect(screen.getByLabelText('Current theme')).toHaveTextContent('dark');
  });
});
