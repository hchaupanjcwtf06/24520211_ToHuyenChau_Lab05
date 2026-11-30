import { afterEach, describe, expect, it, vi } from 'vitest';
import { endorseReel, getReels } from '../src/lib/api.js';
import {reelFixtures} from '../server/fixtures.js';
afterEach(() => vi.unstubAllGlobals());
describe('abortable API client', () => {
  it('accepts measured uploaded media with explicitly unknown telemetry',async()=>{vi.stubGlobal('fetch',vi.fn(async()=>({ok:true,json:async()=>reelFixtures.map(clip=>({...clip,endorsements:0}))})));expect((await getReels())[0]).toMatchObject({fps:30,player:null,map:null,verticalRecoilDeg:null,syncOffsetMs:null});});
  it('passes AbortSignal and rejects invalid server data', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => [null] }));
    vi.stubGlobal('fetch', fetchMock);
    const signal = new AbortController().signal;
    await expect(getReels({ signal })).rejects.toThrow('không hợp lệ');
    expect(fetchMock).toHaveBeenCalledWith('/api/v2/reels', { signal });
  });
  it('surfaces HTTP errors without retrying mutations', async () => {
    const fetchMock = vi.fn(async () => ({ ok: false, json: async () => ({ error: 'Reel not found' }) }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(endorseReel('100000000000000000000001')).rejects.toThrow('Reel not found');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
