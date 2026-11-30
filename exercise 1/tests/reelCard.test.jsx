// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { ReelProvider } from '../src/context/ReelProvider.jsx';
import { ReelCard } from '../src/components/ReelCard.jsx';
import { reelFixtures } from '../server/fixtures.js';
afterEach(cleanup);
describe('semantic reel card', () => {
  it('labels the article/video and preserves inline muted media attributes', () => {
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const { container } = render(<ReelProvider><ReelCard clip={{ ...reelFixtures[0], endorsements: 0 }} index={0} total={3} /></ReelProvider>);
    expect(screen.getByRole('article', { name: reelFixtures[0].title })).toHaveAttribute('data-reel-id', reelFixtures[0]._id);
    expect(container.querySelector('video').muted).toBe(true);
    expect(container.querySelector('video')).toHaveAttribute('playsinline');
  });
});
