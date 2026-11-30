import { evidenceClips } from '../data/evidence.js';

/** All stored state is a source value. Filtered lists/page slices are never stored. */
export const initialState = Object.freeze({
  theme: 'dark',
  activeTab: 'evidence',
  evidenceList: evidenceClips,
  searchQuery: '',
  filterTag: 'all',
  stage: 'all',
  currentPage: 1,
  pageSize: 6,
});

export const actionTypes = Object.freeze({
  TOGGLE_THEME: 'TOGGLE_THEME',
  SET_TAB: 'SET_TAB',
  SET_QUERY: 'SET_QUERY',
  SET_PLAYER: 'SET_PLAYER',
  SET_STAGE: 'SET_STAGE',
  SET_PAGE: 'SET_PAGE',
  SET_PAGE_SIZE: 'SET_PAGE_SIZE',
  RESET_FILTERS: 'RESET_FILTERS',
});

export const pageSizes = Object.freeze([3, 6, 9]);
export const playerTags = Object.freeze(['all', 'himass', 'tanvuu']);
export const stages = Object.freeze(['all', 'qualifiers', 'semifinals', 'finals']);
