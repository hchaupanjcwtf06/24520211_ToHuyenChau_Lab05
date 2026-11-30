import fs from 'node:fs';
import { expect,it } from 'vitest';
import { supportSchema } from '../src/agent/supportInput.js';
import { searchSchema } from '../src/agent/searchTool.js';
it('publishes actual tool schemas, API routes, budgets and consent boundaries',()=>{const text=fs.readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8');const schemas=[...text.matchAll(/```json\s*([\s\S]*?)```/g)].map(match=>JSON.parse(match[1]));expect(schemas[0].properties.limit).toEqual(searchSchema.properties.limit);expect(schemas[1].required).toEqual(supportSchema.required);expect(schemas[1].properties.roomId).toEqual(supportSchema.properties.roomId);for(const fragment of ['client.requestUserInteraction','100 invocations','20 approved sends','POST /api/rooms/:roomId/messages','synthetic clicks cannot approve','demonstration'])expect(text).toContain(fragment);});
