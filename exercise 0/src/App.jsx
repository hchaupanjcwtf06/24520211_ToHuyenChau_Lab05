import { AppProvider } from './context/AppProvider.jsx';
import { useAppDispatch, useAppState } from './context/useAppContext.js';
import { ThemeToggle } from './components/ThemeToggle.jsx';
import { EvidenceArchive } from './components/EvidenceArchive.jsx';
import { actionTypes } from './state/initialState.js';
import './styles/app.css';

function Navigation() {
  const { activeTab } = useAppState();
  const dispatch = useAppDispatch();
  return (
    <nav aria-label="Điều hướng chính" className="workspace-nav">
      {[
        { id: 'evidence', number: '01', label: 'Kho tư liệu' },
        { id: 'guide', number: '02', label: 'Hướng dẫn' },
      ].map(tab => (
        <button key={tab.id} type="button" aria-current={activeTab === tab.id ? 'page' : undefined}
          onClick={() => dispatch({ type: actionTypes.SET_TAB, payload: tab.id })}>
          <span className="nav-number" aria-hidden="true">{tab.number}</span>
          {tab.label}
          <span className="nav-arrow" aria-hidden="true">↗</span>
        </button>
      ))}
    </nav>
  );
}

function Guide() {
  return (
    <section className="guide-panel" aria-labelledby="guide-title">
      <p className="eyebrow">Bắt đầu tại đây</p>
      <h1 id="guide-title">Mỗi góc nhìn, một tư liệu.</h1>
      <p>Tìm và sắp xếp các hồ sơ của Himass và TanVuu trong cùng một không gian.</p>
      <ol className="guide-steps">
        <li><strong>Tìm đúng góc nhìn</strong><p>Tìm theo tiêu đề hoặc bản đồ. Lọc thêm theo tuyển thủ và vòng đấu.</p></li>
        <li><strong>Duyệt theo trang</strong><p>Chọn số hồ sơ mỗi trang, sau đó dùng các nút chuyển trang để xem tiếp.</p></li>
        <li><strong>Xem thông tin hồ sơ</strong><p>Mở phần chi tiết của thẻ để đọc mô tả. Dùng nút Giao diện để đổi sáng/tối.</p></li>
      </ol>
    </section>
  );
}

function Workspace() {
  const { activeTab } = useAppState();
  return (
    <div className="workspace">
      <a className="skip-link" href="#main-content">Chuyển đến nội dung</a>
      <aside className="sidebar">
        <a className="brand" href="./" aria-label="Evidence Archive · Trang chủ">
          <span className="brand-mark" aria-hidden="true">E<span>↗</span></span>
          <span>Evidence<span className="brand-subtitle">ARCHIVE / 05</span></span>
        </a>
        <p className="sidebar-caption">Không gian tư liệu</p>
        <Navigation />
        <div className="sidebar-note"><span className="note-line" /><p>Mọi góc nhìn đều<br />xứng đáng được xem.</p><span className="eyebrow">#JusticeForHimassTanVuu</span></div>
        <footer className="sidebar-footer"><span>UIT · S3T</span><span>LAB 05 / EX 00</span></footer>
      </aside>
      <div className="workspace-body">
        <header className="topbar"><p><span className="status-dot" /> Cộng đồng / <strong>Evidence Archive</strong></p><ThemeToggle /></header>
        <main id="main-content" tabIndex={-1}>
          {activeTab === 'evidence' ? (
            <section className="archive-panel" aria-labelledby="archive-title">
              <p className="eyebrow">Tư liệu cộng đồng / Himass & TanVuu</p>
              <h1 id="archive-title">Kho tư liệu<span className="title-dot">.</span></h1>
              <p className="page-description">Tập hợp góc nhìn. Kết nối bằng chứng.</p>
              <EvidenceArchive />
            </section>
          ) : <Guide />}
        </main>
        <footer className="page-footer"><span>EVIDENCE ARCHIVE</span><span>Himass & TanVuu / Community collection</span></footer>
      </div>
    </div>
  );
}

export default function App() {
  return <AppProvider><Workspace /></AppProvider>;
}
