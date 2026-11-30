import { createContext, useContext } from 'react';
export const ReelStateContext = createContext(null);
export const ReelDispatchContext = createContext(null);
export function useReelState() { const state = useContext(ReelStateContext); if (!state) throw new Error('ReelProvider required'); return state; }
export function useReelDispatch() { const dispatch = useContext(ReelDispatchContext); if (!dispatch) throw new Error('ReelProvider required'); return dispatch; }
