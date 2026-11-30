import { useContext } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { AppDispatchContext, AppStateContext } from '../src/context/contexts.js';

function Consumer() {
  const state = useContext(AppStateContext);
  const dispatch = useContext(AppDispatchContext);
  return <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>{state.theme}</button>;
}

describe('AppProvider', () => {
  it('wires separate state and dispatch channels to the reducer', () => {
    render(<AppProvider><Consumer /></AppProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'dark' }));
    expect(screen.getByRole('button', { name: 'light' })).toBeInTheDocument();
  });
});
