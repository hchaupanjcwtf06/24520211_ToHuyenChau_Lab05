export function EmptyResults({ onReset }) {
  return (
    <div className="empty-results">
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="8" y="7" width="30" height="34" rx="4" /><path d="M15 17h16m-16 7h10m-10 7h6m10-5 10 10m0-10L31 36" /></svg>
      <h3>Chưa tìm thấy hồ sơ phù hợp</h3>
      <p>Thử từ khóa khác hoặc xóa bớt điều kiện lọc.</p>
      {onReset && <button className="reset-button" type="button" onClick={onReset}>Đặt lại bộ lọc <span aria-hidden="true">↗</span></button>}
    </div>
  );
}
