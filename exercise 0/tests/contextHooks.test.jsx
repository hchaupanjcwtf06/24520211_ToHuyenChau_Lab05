import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../src/context/AppProvider.jsx';
import { useAppDispatch, useAppState } from '../src/context/useAppContext.js';

describe('context hooks', () => {
  it('fails clearly when a state consumer has no provider', () => {
    expect(() => renderHook(useAppState)).toThrow('useAppState must be used within AppProvider');
  });

  it('fails clearly when a dispatch consumer has no provider', () => {
    expect(() => renderHook(useAppDispatch)).toThrow('useAppDispatch must be used within AppProvider');
  });

  it('exposes stable dispatch without subscribing to state', () => {
    const wrapper = ({ children }) => <AppProvider>{children}</AppProvider>;
    const { result, rerender } = renderHook(useAppDispatch, { wrapper });
    const first = result.current;
    rerender();
    expect(result.current).toBe(first);
    expect(typeof first).toBe('function');
  });
});
