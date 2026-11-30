// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, act } from '@testing-library/react';
import { useRef } from 'react';
import { useReelPlayback } from '../src/hooks/useReelPlayback.js';
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe('IntersectionObserver playback lifecycle', () => {
  it('requires 75% visibility, pauses offscreen and cleans up pending play races', async () => {
    let callback; let target;
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb, options) { callback = cb; expect(options.threshold).toBe(0.75); }
      observe(node) { target = node; }
      disconnect() { disconnect(); }
    });
    let resolvePlay;
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => new Promise(resolve => { resolvePlay = resolve; }));
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const onVisible = vi.fn();
    function Harness() {
      const videoRef = useRef(null); const containerRef = useRef(null);
      useReelPlayback({ videoRef, containerRef, onVisible, autoplay: true });
      return <article ref={containerRef}><video ref={videoRef} /></article>;
    }
    const { unmount } = render(<Harness />);
    act(() => callback([{ target, isIntersecting: true, intersectionRatio: 0.5 }]));
    expect(play).not.toHaveBeenCalled();
    act(() => callback([{ target, isIntersecting: true, intersectionRatio: 0.8 }]));
    expect(play).toHaveBeenCalledTimes(1); expect(onVisible).toHaveBeenCalledTimes(1);
    act(() => callback([{ target, isIntersecting: false, intersectionRatio: 0 }]));
    const pauses = pause.mock.calls.length;
    await act(async () => { resolvePlay(); });
    expect(pause.mock.calls.length).toBeGreaterThan(pauses);
    unmount(); expect(disconnect).toHaveBeenCalledTimes(1);
  });
  it('catches autoplay rejection and offers manual playback feedback', async () => {
    let callback; let target;
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb) { callback = cb; }
      observe(node) { target = node; }
      disconnect() {}
    });
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(new DOMException('Blocked', 'NotAllowedError'));
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const onVisible = vi.fn();
    function Harness() {
      const videoRef = useRef(null); const containerRef = useRef(null);
      const { playbackError } = useReelPlayback({ videoRef, containerRef, onVisible, autoplay: true });
      return <article ref={containerRef}><video ref={videoRef} /><p>{playbackError}</p></article>;
    }
    const { container } = render(<Harness />);
    await act(async () => callback([{ target, isIntersecting: true, intersectionRatio: 1 }]));
    expect(container.textContent).toContain('Nhấn Phát');
  });
});
