export function MediaControls({ playing, muted, onPlayback, onMute }) {
  return <div className="media-controls">
    <button type="button" onClick={onPlayback} aria-pressed={playing}>{playing ? 'Tạm dừng' : 'Phát'}</button>
    <button type="button" onClick={onMute} aria-pressed={muted}>{muted ? 'Bật tiếng' : 'Tắt tiếng'}</button>
  </div>;
}
