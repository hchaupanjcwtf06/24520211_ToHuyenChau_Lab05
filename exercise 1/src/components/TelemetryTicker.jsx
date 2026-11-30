import { useReelDispatch, useReelState } from '../context/contexts.js';
import '../styles/ticker.css';
export function TelemetryTicker({ clip }) {
  const { tickerPaused } = useReelState(); const dispatch = useReelDispatch();
  const text = `${clip.fps} FPS   /   RECOIL ${clip.verticalRecoilDeg==null?'—':`${clip.verticalRecoilDeg}°`}   /   SYNC ${clip.syncOffsetMs==null?'—':`${clip.syncOffsetMs} ms`}${clip.map?`   /   ${clip.map.toUpperCase()}`:''}`;
  return <div className="telemetry-ticker" data-paused={tickerPaused}>
    <div className="ticker-window"><div className="ticker-track"><span>{text}</span><span aria-hidden="true">{text}</span></div></div>
    <button type="button" onClick={() => dispatch({ type: 'TOGGLE_TICKER' })} aria-pressed={tickerPaused}>{tickerPaused ? 'Chạy chữ' : 'Dừng chữ'}</button>
  </div>;
}
