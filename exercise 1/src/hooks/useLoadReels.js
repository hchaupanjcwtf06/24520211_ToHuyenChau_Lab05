import { useEffect, useReducer } from 'react';
import { useReelDispatch } from '../context/contexts.js';
import { getReels } from '../lib/api.js';
export function useLoadReels() {
  const dispatch = useReelDispatch();
  const [attempt, retry] = useReducer(value => value + 1, 0);
  useEffect(() => {
    const controller = new AbortController();
    dispatch({ type: 'LOADING' });
    getReels({ signal: controller.signal }).then(reels => {
      if (!controller.signal.aborted) dispatch({ type: 'LOADED', payload: reels });
    }).catch(error => {
      if (!controller.signal.aborted) dispatch({ type: 'LOAD_FAILED', payload: error.message });
    });
    return () => controller.abort();
  }, [attempt, dispatch]);
  return retry;
}
