import { describe, expect, it } from 'vitest';
import { initialState, reelReducer } from '../src/state/reelReducer.js';
describe('pure reel state', () => {
  const reel = Object.freeze({ _id: 'reel-1', endorsements: 5 });
  const state = Object.freeze({ ...initialState, reels: Object.freeze([reel]) });
  it('loads and derives the initial active document without mutating inputs', () => {
    const action = { type: 'LOADED', payload: state.reels };
    expect(reelReducer(initialState, action)).toEqual(reelReducer(initialState, action));
    expect(reelReducer(initialState, action)).toMatchObject({ activeId: 'reel-1', status: 'ready' });
    expect(initialState.reels).toEqual([]);
  });
  it('handles pending/error and never regresses an already newer counter', () => {
    const pending = reelReducer(state, { type: 'ENDORSE_PENDING', id: 'reel-1' });
    expect(pending.pending['reel-1']).toBe(true);
    const done = reelReducer(pending, { type: 'ENDORSE_SUCCESS', payload: { _id: 'reel-1', endorsements: 3 } });
    expect(done.reels[0].endorsements).toBe(5);
    expect(done.pending['reel-1']).toBe(false);
    expect(state.reels[0]).toBe(reel);
  });
  it('ignores unknown actions and invalid active IDs', () => {
    expect(reelReducer(state, { type: 'UNKNOWN' })).toBe(state);
    expect(reelReducer(state, { type: 'SET_ACTIVE', payload: 'absent' })).toBe(state);
  });
});
