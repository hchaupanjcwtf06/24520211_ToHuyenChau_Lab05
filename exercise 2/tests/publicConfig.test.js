import { expect,it } from 'vitest';
import { publicConfig } from '../src/config.js';
it('reports missing public configuration without inventing keys',()=>{expect(publicConfig({}).missing).toHaveLength(6);expect(publicConfig({VITE_PUSHER_KEY:'x'}).missing).toHaveLength(5);expect(publicConfig({PUSHER_SECRET:'never'})).not.toHaveProperty('secret');});
