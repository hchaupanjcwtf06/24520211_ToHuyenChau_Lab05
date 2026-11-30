import { useMemo } from 'react';
import { createSearchTool } from '../agent/searchTool.js';
import { useWebMcpTools } from './useWebMcpTools.js';
export function useEvidenceMcp(capability){const tools=useMemo(()=>[createSearchTool()],[]);return useWebMcpTools(tools,capability);}
