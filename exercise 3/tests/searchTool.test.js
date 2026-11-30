import { expect,it,vi } from 'vitest';
import { createSearchTool,searchSchema } from '../src/agent/searchTool.js';
it('declares a read-only JSON schema and executes without a mutation service',async()=>{const tool=createSearchTool();expect(tool.inputSchema).toBe(searchSchema);expect(tool.annotations.readOnlyHint).toBe(true);expect((await tool.execute({player:'TanVuu'})).clips).toHaveLength(6);expect((await tool.execute({player:4})).code).toBe('INVALID_INPUT');});
it('never queries after an invocation is canceled',async()=>{const query=vi.fn();expect((await createSearchTool(query).execute({},{signal:AbortSignal.abort()})).code).toBe('CANCELED');expect(query).not.toHaveBeenCalled();});
