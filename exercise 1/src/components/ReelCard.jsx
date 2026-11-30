import { useCallback, useId, useRef, useState } from 'react';

import { useReelDispatch, useReelState } from '../context/contexts.js';
import { useReelPlayback } from '../hooks/useReelPlayback.js';

import { MediaControls } from './MediaControls.jsx';

import { TelemetryTicker } from './TelemetryTicker.jsx';

import { EndorseButton } from './EndorseButton.jsx';

export function ReelCard({ clip, index, total }) {
  const titleId = useId();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const dispatch = useReelDispatch();
  const { autoplay } = useReelState();
  const onVisible = useCallback(() => dispatch({ type: 'SET_ACTIVE', payload: clip._id }), [dispatch, clip._id]);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const { playbackError, togglePlayback } = useReelPlayback({ videoRef, containerRef, onVisible, autoplay });
  return (
    <article ref={containerRef} className="reel-card" aria-labelledby={titleId} data-reel-id={clip._id}>
      <video ref={videoRef} src={clip.videoUrl} muted={muted} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setMediaError(true)} loop playsInline preload="metadata" aria-label={`Video ${clip.title}`} />
      <div className="video-shade" />
      <p className="playback-error" role="status">{mediaError ? 'Không thể tải tệp video. Kiểm tra thư mục media.' : playbackError}</p>
      <div className="reel-topline"><span className="view-badge">VIDEO COLLECTION</span><span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
      <div className="reel-caption"><p className="reel-player"><span className="player-avatar">{clip.player?clip.player[0]:String(index+1).padStart(2,'0')}</span>{clip.player||'Video tải lên'}{clip.map&&<span className="map-tag">{clip.map}</span>}</p><h2 id={titleId}>{clip.title}</h2><p className="reel-tagline">{clip.player?'#JusticeForHimassTanVuu':'Cuộn để xem video tiếp theo'}</p></div>
      <MediaControls playing={playing} muted={muted} onPlayback={togglePlayback} onMute={() => setMuted(value => !value)} />
      <TelemetryTicker clip={clip} />
      <EndorseButton clip={clip} />
    </article>
  );
}
