import { useCallback, useId, useRef } from 'react';

import { useReelDispatch, useReelState } from '../context/contexts.js';
import { useReelPlayback } from '../hooks/useReelPlayback.js';

export function ReelCard({ clip, index, total }) {
  const titleId = useId();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const dispatch = useReelDispatch();
  const { autoplay } = useReelState();
  const onVisible = useCallback(() => dispatch({ type: 'SET_ACTIVE', payload: clip._id }), [dispatch, clip._id]);
  const { playbackError } = useReelPlayback({ videoRef, containerRef, onVisible, autoplay });
  return (
    <article ref={containerRef} className="reel-card" aria-labelledby={titleId} data-reel-id={clip._id}>
      <video ref={videoRef} src={clip.videoUrl} muted loop playsInline preload="metadata" aria-label={`Video ${clip.title}`} />
      <div className="video-shade" />
      <p className="playback-error" role="status">{playbackError}</p>
      <div className="reel-topline"><span className="view-badge">POV COLLECTION</span><span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
      <div className="reel-caption"><p className="reel-player"><span className="player-avatar">{clip.player[0]}</span>{clip.player}<span className="map-tag">{clip.map}</span></p><h2 id={titleId}>{clip.title}</h2><p className="reel-tagline">#JusticeForHimassTanVuu</p></div>
    </article>
  );
}
