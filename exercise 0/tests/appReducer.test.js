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

  it('is deterministic and never mutates a deeply frozen input', () => {
    const item = Object.freeze({ _id: 'evidence-1', title: 'POV' });
    const state = Object.freeze({ ...initialState, evidenceList: Object.freeze([item]) });
    const action = Object.freeze({ type: actionTypes.TOGGLE_THEME });
    const before = JSON.stringify(state);
    expect(appReducer(state, action)).toEqual(appReducer(state, action));
    expect(JSON.stringify(state)).toBe(before);
    expect(appReducer(state, action).evidenceList[0]).toBe(item);
    expect(initialState.theme).toBe('dark');
  });

  it.each([undefined, null, {}, { type: 'UNKNOWN' },
    { type: actionTypes.SET_TAB, payload: 'unsupported' },
    { type: actionTypes.SET_TAB, payload: 'evidence' }])(
    'preserves identity for invalid or unchanged actions (%j)', (action) => {
      expect(appReducer(initialState, action)).toBe(initialState);
    },
  );
});
