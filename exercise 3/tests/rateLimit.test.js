import { expect,it } from 'vitest';
import { createRateLimit } from '../src/agent/rateLimit.js';
it('enforces a sliding window and recovers after it expires',()=>{let time=0;const allow=createRateLimit({limit:2,windowMs:100,now:()=>time});expect(allow()).toBe(true);expect(allow()).toBe(true);expect(allow()).toBe(false);time=100;expect(allow()).toBe(true);});
