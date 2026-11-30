import { useCallback, useEffect, useRef } from 'react';
import { useReelDispatch } from '../context/contexts.js';
import { endorseReel } from '../lib/api.js';
export function useEndorsement() {
  const dispatch = useReelDispatch();
  const requests = useRef(new Map());
  useEffect(() => {
    const owned = requests.current;
    return () => { for (const controller of owned.values()) controller.abort(); owned.clear(); };
  }, []);
  return useCallback(async id => {
    if (requests.current.has(id)) return;
    const controller = new AbortController(); requests.current.set(id, controller);
    dispatch({ type: 'ENDORSE_PENDING', id });
    try {
      const updated = await endorseReel(id, { signal: controller.signal });
      if (!controller.signal.aborted) dispatch({ type: 'ENDORSE_SUCCESS', payload: updated });
    } catch (error) {
      if (!controller.signal.aborted) dispatch({ type: 'ENDORSE_FAILED', id, payload: error.message });
    } finally { if (requests.current.get(id) === controller) requests.current.delete(id); }
  }, [dispatch]);
}
