import { useReelDispatch, useReelState } from '../context/contexts.js';
export function FeedControls() {
  const { autoplay } = useReelState(); const dispatch = useReelDispatch();
  return <button className="autoplay-button" type="button" aria-pressed={autoplay}
    onClick={() => dispatch({ type: 'TOGGLE_AUTOPLAY' })}>Tự phát <span>{autoplay ? 'Bật' : 'Tắt'}</span></button>;
}
