import { ReelProvider } from './context/ReelProvider.jsx';
import { useReelState } from './context/contexts.js';
import { useLoadReels } from './hooks/useLoadReels.js';
import { ReelCard } from './components/ReelCard.jsx';

import { FeedControls } from './components/FeedControls.jsx';

import './styles/reels.css';

function Workspace() {
  const { reels, status, loadError, activeId } = useReelState();
  const retry = useLoadReels();
  const active = reels.find(reel => reel._id === activeId);
  const frameRates=[...new Set(reels.map(reel=>reel.fps))];
  const rateLabel=frameRates.length?`${frameRates.join(' / ')} FPS`:'— FPS';
  return (
    <div className="reels-app">
      <a className="skip-link" href="#reel-feed">Chuyển đến video</a>
      <header className="app-header"><a href="./" className="brand"><span className="brand-mark" aria-hidden="true">E↗</span><span>Evidence<span className="brand-sub">REELS / 05</span></span></a><span className="header-caption">Cộng đồng / Kho góc nhìn</span><span className="lab-badge">LAB 05 · EX 01</span><FeedControls /></header>
      <div className="reels-layout">
        <aside className="intro-panel"><p className="eyebrow">EVIDENCE ARCHIVE / CHAPTER 01</p><h1>Mỗi khung hình.<br />Một góc nhìn<span>.</span></h1><p className="intro-copy">Video bạn chọn trong một luồng cuộn dọc. Dừng lại để xem, bật tiếng hoặc ủng hộ video bạn thích.</p><div className="intro-divider" /><p className="intro-note">Cuộn để xem tiếp <span aria-hidden="true">↓</span></p><p className="collection-label">{String(reels.length).padStart(2, '0')} REELS / {rateLabel}</p></aside>
        <main id="reel-feed" className="reel-feed" tabIndex={0} aria-label="Video reels, cuộn dọc để xem tiếp">
          {status === 'loading' && <div className="feed-message" role="status">Đang tải bộ sưu tập…</div>}
          {status === 'error' && <div className="feed-message" role="alert"><h2>Chưa thể tải video</h2><p>{loadError}</p><button type="button" onClick={retry}>Thử lại</button></div>}
          {status === 'ready' && !reels.length && <div className="feed-message" role="status">Chưa có video. Chạy seed để thêm bộ sưu tập.</div>}
          {status === 'ready' && reels.map((clip, index) => <ReelCard key={clip._id} clip={clip} index={index} total={reels.length} />)}
        </main>
        <aside className="detail-panel" aria-label="Thông tin video đang xem"><p className="eyebrow">Đang xem</p><h2>{active?.player || active?.title || 'Bộ sưu tập'}</h2><p className="detail-map">{active?.map || 'Video tải lên'}</p><div className="detail-stat"><span>Tốc độ khung hình</span><strong>{active?.fps ?? '—'} <small>FPS</small></strong></div><div className="detail-stat"><span>Góc recoil</span><strong>{active?.verticalRecoilDeg ?? '—'}<small>°</small></strong></div><div className="detail-stat"><span>Độ lệch đồng bộ</span><strong>{active?.syncOffsetMs ?? '—'} <small>ms</small></strong></div><p className="detail-footnote">UIT · S3T<br />Local reels collection</p></aside>
      </div>
    </div>
  );
}
export default function App() { return <ReelProvider><Workspace /></ReelProvider>; }
