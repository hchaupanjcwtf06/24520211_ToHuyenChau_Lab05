import { useReducer } from 'react';
import { AppDispatchContext, AppStateContext } from './contexts.js';
import { appReducer } from '../state/appReducer.js';
import { initialState } from '../state/initialState.js';
import { useDocumentTheme } from '../hooks/useDocumentTheme.js';

export function AppProvider({ children, startingState = initialState }) {
  const [state, dispatch] = useReducer(appReducer, startingState);
  useDocumentTheme(state.theme);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}
