import { describe,expect,it } from 'vitest';
import { loadConfig } from '../server/config.js';
describe('isolated configuration',()=>{
  it('defaults to a separate replica set and never invents service keys',()=>{
    expect(loadConfig({}).mongodbUri).toContain('27020');
    expect(loadConfig({}).pusher.secret).toBeUndefined();
    expect(loadConfig({}).firebaseProjectId).toBeUndefined();
  });
  it('rejects invalid ports/protocols',()=>{
    expect(()=>loadConfig({PORT:'bad'})).toThrow();
    expect(()=>loadConfig({MONGODB_URI:'https://example.com'})).toThrow();
  });
});
