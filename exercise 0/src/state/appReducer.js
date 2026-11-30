import { actionTypes } from './initialState.js';

/** Pure transition function: no DOM, network, storage or clock access. */
export function appReducer(state, action) {
  switch (action?.type) {
    case actionTypes.TOGGLE_THEME:
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case actionTypes.SET_TAB:
      return ['evidence', 'guide'].includes(action.payload) && action.payload !== state.activeTab
        ? { ...state, activeTab: action.payload }
        : state;
    default:
      return state;
  }
}
