import { describe, expect, it } from 'vitest';
import { loadConfig } from '../server/config.js';

describe('runtime config', () => {
  it('isolates default local development from the standard MongoDB port', () => {
    expect(loadConfig({})).toMatchObject({ port: 3002, host: '127.0.0.1', mongodbUri: 'mongodb://127.0.0.1:27018/lab05_exercise1' });
  });
  it('accepts explicit deployment variables without requiring fabricated credentials', () => {
    expect(loadConfig({ PORT: '8080', MONGODB_URI: 'mongodb://localhost/test', MONGOD_BIN: 'custom' })).toMatchObject({ port: 8080, mongoBinary: 'custom' });
  });
  it.each(['0', '-1', 'abc', '65536'])('rejects invalid port %s', port => {
    expect(() => loadConfig({ PORT: port })).toThrow('PORT');
  });
  it('rejects invalid database protocols', () => expect(() => loadConfig({ MONGODB_URI: 'https://example.com' })).toThrow('MONGODB_URI'));
});
