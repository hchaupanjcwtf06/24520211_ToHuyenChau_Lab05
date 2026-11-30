import { useReducer } from 'react';
import { ReelDispatchContext, ReelStateContext } from './contexts.js';
import { initialState, reelReducer } from '../state/reelReducer.js';
export function ReelProvider({ children }) {
  const [state, dispatch] = useReducer(reelReducer, initialState);
  return <ReelStateContext.Provider value={state}><ReelDispatchContext.Provider value={dispatch}>{children}</ReelDispatchContext.Provider></ReelStateContext.Provider>;
}
