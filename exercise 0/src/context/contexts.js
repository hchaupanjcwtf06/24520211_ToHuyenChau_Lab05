import { createContext } from 'react';

// Keeping declarations separate lets Fast Refresh preserve the provider boundary.
export const AppStateContext = createContext(null);
export const AppDispatchContext = createContext(null);

AppStateContext.displayName = 'AppStateContext';
AppDispatchContext.displayName = 'AppDispatchContext';
