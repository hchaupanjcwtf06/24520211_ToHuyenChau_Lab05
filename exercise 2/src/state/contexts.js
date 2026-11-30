import { createContext,useContext } from 'react';
export const ChatStateContext=createContext(null),ChatDispatchContext=createContext(null),ServicesContext=createContext(null);
export const useChatState=()=>useContext(ChatStateContext);
export const useChatDispatch=()=>useContext(ChatDispatchContext);
export const useServices=()=>useContext(ServicesContext);
