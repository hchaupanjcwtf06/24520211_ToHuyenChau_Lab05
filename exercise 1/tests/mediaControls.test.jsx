// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ReelProvider } from '../src/context/ReelProvider.jsx';
import { ReelCard } from '../src/components/ReelCard.jsx';
import { reelFixtures } from '../server/fixtures.js';
afterEach(cleanup);
describe('native playback controls', () => {
  it('toggles actual media mute and reflects play/pause events', () => {
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const { container } = render(<ReelProvider><ReelCard clip={{ ...reelFixtures[0], endorsements: 0 }} index={0} total={3} /></ReelProvider>);
    const video = container.querySelector('video');
    fireEvent.click(screen.getByRole('button', { name: 'Bật tiếng' }));
    expect(video.muted).toBe(false);
    fireEvent.play(video);
    expect(screen.getByRole('button', { name: 'Tạm dừng' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.pause(video);
    expect(screen.getByRole('button', { name: 'Phát', exact: true })).toHaveAttribute('aria-pressed', 'false');
  });
});
