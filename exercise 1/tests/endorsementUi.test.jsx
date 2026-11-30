// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { reelFixtures } from '../server/fixtures.js';
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe('live endorsement UI', () => {
  it('deduplicates pending clicks and displays the server-returned count', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    let resolvePatch;
    const records = reelFixtures.map(reel => ({ ...reel, endorsements: 0 }));
    const fetchMock = vi.fn((_url, options) => options?.method === 'PATCH'
      ? new Promise(resolve => { resolvePatch = resolve; }) : Promise.resolve({ ok: true, json: async () => records }));
    vi.stubGlobal('fetch', fetchMock); render(<App />);
    const article = await screen.findByRole('article', { name: records[0].title });
    const button = within(article).getByRole('button', { name: /Ủng hộ/ });
    fireEvent.click(button); fireEvent.click(button);
    expect(button).toBeDisabled(); expect(fetchMock).toHaveBeenCalledTimes(2);
    await act(async () => { resolvePatch({ ok: true, json: async () => ({ ...records[0], endorsements: 1 }) }); });
    await waitFor(() => expect(within(article).getByRole('button', { name: /Ủng hộ 1/ })).toBeEnabled());
  });
});
