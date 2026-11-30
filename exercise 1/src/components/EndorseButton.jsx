import { useReelState } from '../context/contexts.js';
import { useEndorsement } from '../hooks/useEndorsement.js';
export function EndorseButton({ clip }) {
  const { pending, errors } = useReelState(); const endorse = useEndorsement();
  return <div className="endorse-control"><button type="button" disabled={Boolean(pending[clip._id])} onClick={() => endorse(clip._id)}>
    <span aria-hidden="true">♡</span> {pending[clip._id] ? 'Đang gửi…' : 'Ủng hộ'} <strong>{clip.endorsements}</strong>
  </button><span className="endorse-error" role="alert">{errors[clip._id] || ''}</span></div>;
}
