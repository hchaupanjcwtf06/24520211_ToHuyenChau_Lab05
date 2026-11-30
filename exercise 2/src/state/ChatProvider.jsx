import { useReducer } from 'react';
import { ChatStateContext,ChatDispatchContext,ServicesContext } from './contexts.js';
import { chatReducer,initialState } from './reducer.js';
export function ChatProvider({services,children}){const [state,dispatch]=useReducer(chatReducer,initialState);return <ServicesContext value={services}><ChatDispatchContext value={dispatch}><ChatStateContext value={state}>{children}</ChatStateContext></ChatDispatchContext></ServicesContext>;}
