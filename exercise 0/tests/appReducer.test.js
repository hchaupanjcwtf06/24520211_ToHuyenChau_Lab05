import { describe, expect, it } from 'vitest';
import { appReducer } from '../src/state/appReducer.js';
import { actionTypes, initialState } from '../src/state/initialState.js';

describe('appReducer transitions', () => {
  it('toggles theme in both directions', () => {
    const light = appReducer(initialState, { type: actionTypes.TOGGLE_THEME });
    expect(light.theme).toBe('light');
    expect(appReducer(light, { type: actionTypes.TOGGLE_THEME }).theme).toBe('dark');
  });

  it('changes only the requested tab', () => {
    const result = appReducer(initialState, { type: actionTypes.SET_TAB, payload: 'guide' });
    expect(result.activeTab).toBe('guide');
    expect(result.evidenceList).toBe(initialState.evidenceList);
    expect(result.theme).toBe(initialState.theme);
  });
});
