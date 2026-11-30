import { describe, expect, it } from 'vitest';
import { appReducer } from '../src/state/appReducer.js';
import { initialState } from '../src/state/initialState.js';

describe('filter and pagination state transitions', () => {
  const stateOnPageTwo = Object.freeze({ ...initialState, currentPage: 2 });

  it.each([
    ['SET_QUERY', 'erangel', 'searchQuery'],
    ['SET_PLAYER', 'himass', 'filterTag'],
    ['SET_STAGE', 'finals', 'stage'],
    ['SET_PAGE_SIZE', 3, 'pageSize'],
  ])('%s resets pagination atomically', (type, payload, field) => {
    const action = Object.freeze({ type, payload });
    const result = appReducer(stateOnPageTwo, action);
    expect(result.currentPage).toBe(1);
    expect(result[field]).toBe(payload);
    expect(result.evidenceList).toBe(stateOnPageTwo.evidenceList);
    expect(stateOnPageTwo.currentPage).toBe(2);
    expect(appReducer(stateOnPageTwo, action)).toEqual(result);
  });

  it.each([
    ['SET_PLAYER', 'someone'], ['SET_STAGE', 'unknown'], ['SET_QUERY', null],
    ['SET_PAGE', 0], ['SET_PAGE', '2'], ['SET_PAGE', 1.1], ['SET_PAGE_SIZE', 0], ['SET_PAGE_SIZE', 100],
  ])('ignores invalid %s payload %s', (type, payload) => {
    expect(appReducer(initialState, { type, payload })).toBe(initialState);
  });

  it('keeps filters while changing page and preserves selected page size on reset', () => {
    const active = { ...initialState, filterTag: 'tanvuu', stage: 'finals', searchQuery: 'view', pageSize: 3 };
    const pageTwo = appReducer(active, { type: 'SET_PAGE', payload: 2 });
    expect(pageTwo).toMatchObject({ currentPage: 2, filterTag: 'tanvuu', stage: 'finals' });
    expect(appReducer(pageTwo, { type: 'RESET_FILTERS' })).toMatchObject({
      currentPage: 1, filterTag: 'all', stage: 'all', searchQuery: '', pageSize: 3,
    });
    expect(appReducer(initialState, { type: 'RESET_FILTERS' })).toBe(initialState);
  });
});
