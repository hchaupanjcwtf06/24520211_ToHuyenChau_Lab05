import { actionTypes, pageSizes, playerTags, stages } from './initialState.js';

/** Pure transition function: no DOM, network, storage or clock access. */
export function appReducer(state, action) {
  switch (action?.type) {
    case actionTypes.TOGGLE_THEME:
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case actionTypes.SET_TAB:
      return ['evidence', 'guide'].includes(action.payload) && action.payload !== state.activeTab
        ? { ...state, activeTab: action.payload }
        : state;
    case actionTypes.SET_QUERY:
      return typeof action.payload === 'string' && action.payload !== state.searchQuery
        ? { ...state, searchQuery: action.payload, currentPage: 1 }
        : state;
    case actionTypes.SET_PLAYER:
      return playerTags.includes(action.payload) && action.payload !== state.filterTag
        ? { ...state, filterTag: action.payload, currentPage: 1 }
        : state;
    case actionTypes.SET_STAGE:
      return stages.includes(action.payload) && action.payload !== state.stage
        ? { ...state, stage: action.payload, currentPage: 1 }
        : state;
    case actionTypes.SET_PAGE:
      return Number.isSafeInteger(action.payload) && action.payload > 0 && action.payload !== state.currentPage
        ? { ...state, currentPage: action.payload }
        : state;
    case actionTypes.SET_PAGE_SIZE:
      return pageSizes.includes(action.payload) && action.payload !== state.pageSize
        ? { ...state, pageSize: action.payload, currentPage: 1 }
        : state;
    case actionTypes.RESET_FILTERS:
      if (!state.searchQuery && state.filterTag === 'all' && state.stage === 'all' && state.currentPage === 1) return state;
      return { ...state, searchQuery: '', filterTag: 'all', stage: 'all', currentPage: 1 };
    default:
      return state;
  }
}
