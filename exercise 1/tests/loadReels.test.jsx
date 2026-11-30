// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { ReelProvider } from '../src/context/ReelProvider.jsx';
import { useReelState } from '../src/context/contexts.js';
import { useLoadReels } from '../src/hooks/useLoadReels.js';
import { reelFixtures } from '../server/fixtures.js';
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const wrapper = ({ children }) => <ReelProvider>{children}</ReelProvider>;
describe('reel loading lifecycle', () => {
  it('loads validated server data and aborts the owned request on unmount', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => reelFixtures.map(reel => ({ ...reel, endorsements: 0 })) }));
    vi.stubGlobal('fetch', fetchMock);
    const { result, unmount } = renderHook(() => { useLoadReels(); return useReelState(); }, { wrapper });
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.reels).toHaveLength(3);
    const signal = fetchMock.mock.calls[0][1].signal;
    unmount(); expect(signal.aborted).toBe(true);
  });
  it('aborts an unresolved request without dispatching stale results', () => {
    const fetchMock = vi.fn(() => new Promise(() => {}));
    vi.stubGlobal('fetch', fetchMock);
    const { unmount } = renderHook(useLoadReels, { wrapper });
    unmount(); expect(fetchMock.mock.calls[0][1].signal.aborted).toBe(true);
  });
});
