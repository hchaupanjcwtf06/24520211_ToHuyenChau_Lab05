export const initialState = Object.freeze({ reels: [], status: 'loading', loadError: null, activeId: null, pending: {}, errors: {}, autoplay: true, tickerPaused: false });
export function reelReducer(state, action) {
  switch (action.type) {
    case 'LOADING': return { ...state, status: 'loading', loadError: null };
    case 'LOADED': return { ...state, reels: action.payload, status: 'ready', loadError: null, activeId: action.payload.some(reel => reel._id === state.activeId) ? state.activeId : (action.payload[0]?._id ?? null) };
    case 'LOAD_FAILED': return { ...state, status: 'error', loadError: action.payload };
    case 'SET_ACTIVE': return action.payload !== state.activeId && state.reels.some(reel => reel._id === action.payload) ? { ...state, activeId: action.payload } : state;
    case 'TOGGLE_AUTOPLAY': return { ...state, autoplay: !state.autoplay };
    case 'TOGGLE_TICKER': return { ...state, tickerPaused: !state.tickerPaused };
    case 'ENDORSE_PENDING': return { ...state, pending: { ...state.pending, [action.id]: true }, errors: { ...state.errors, [action.id]: null } };
    case 'ENDORSE_SUCCESS': return { ...state, pending: { ...state.pending, [action.payload._id]: false },
      reels: state.reels.map(reel => reel._id === action.payload._id ? { ...reel, endorsements: Math.max(reel.endorsements, action.payload.endorsements) } : reel) };
    case 'ENDORSE_FAILED': return { ...state, pending: { ...state.pending, [action.id]: false }, errors: { ...state.errors, [action.id]: action.payload } };
    default: return state;
  }
}
