import { useCallback, useEffect, useRef, useState } from 'react';

export function useReelPlayback({ videoRef, containerRef, onVisible, autoplay }) {
  const [playbackError, setPlaybackError] = useState('');
  const userPaused = useRef(false);
  const visible = useRef(false);
  const alive = useRef(false);
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;
    alive.current = true;
    let disposed = false;
    const syncPlayback = () => {
      if (!visible.current || !autoplay || userPaused.current || document.hidden) { video.pause(); return; }
      video.play().then(() => {
        if (disposed || !visible.current || document.hidden || userPaused.current) video.pause();
      }).catch(() => {
        if (!disposed && visible.current) setPlaybackError('Trình duyệt chưa cho tự phát. Nhấn Phát để tiếp tục.');
      });
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      const entry = entries.find(item => item.target === container);
      if (!entry) return;
      visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.75;
      if (visible.current) onVisible();
      syncPlayback();
    }, { threshold: 0.75 });
    observer?.observe(container);
    if (!autoplay) video.pause();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      disposed = true; alive.current = false; visible.current = false;
      observer?.disconnect(); video.pause();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [videoRef, containerRef, onVisible, autoplay]);

  const togglePlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) { userPaused.current = true; video.pause(); return; }
    userPaused.current = false;
    try { await video.play(); if (alive.current) setPlaybackError(''); }
    catch { if (alive.current) setPlaybackError('Không thể phát video. Hãy kiểm tra tệp media rồi thử lại.'); }
  }, [videoRef]);
  return { playbackError, togglePlayback };
}
