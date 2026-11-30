import { Profiler, useContext } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { AppDispatchContext, AppStateContext } from '../src/context/contexts.js';
import { ThemeToggle } from '../src/components/ThemeToggle.jsx';

function ChangeTab() {
  const dispatch = useContext(AppDispatchContext);
  const state = useContext(AppStateContext);
  return <button onClick={() => dispatch({ type: 'SET_TAB', payload: 'guide' })}>{state.activeTab}</button>;
}

describe('dispatch-only render isolation', () => {
  it('does not commit ThemeToggle when sibling state consumers update', () => {
    const onRender = vi.fn();
    render(<AppProvider>
      <Profiler id="theme-boundary" onRender={onRender}><ThemeToggle /></Profiler>
      <ChangeTab />
    </AppProvider>);
    const mounts = onRender.mock.calls.length;
    expect(mounts).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'evidence' }));
    expect(screen.getByRole('button', { name: 'guide' })).toBeInTheDocument();
    expect(onRender).toHaveBeenCalledTimes(mounts);
  });

  it('records no ThemeToggle update when the workspace parent rerenders', () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    window.history.replaceState(null, '', '/?profile=1');
    render(<App />);
    const count = log.mock.calls.length;
    expect(count).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Trang 2', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Himass', exact: true }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Vòng đấu' }), { target: { value: 'finals' } });
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'erangel' } });
    fireEvent.change(screen.getByRole('combobox', { name: 'Hồ sơ mỗi trang' }), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: /Hướng dẫn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Kho tư liệu/ }));
    expect(log).toHaveBeenCalledTimes(count);
    window.history.replaceState(null, '', '/');
  });
});
