import { useId } from 'react';
import { useAppDispatch } from '../context/useAppContext.js';
import { actionTypes, pageSizes } from '../state/initialState.js';

export function Pagination({ pagination }) {
  const dispatch = useAppDispatch();
  const sizeId = useId();
  const { page, pageSize, totalPages, totalItems, startItem, endItem } = pagination;
  const goToPage = target => dispatch({ type: actionTypes.SET_PAGE, payload: target });

  return (
    <div className="pagination-bar">
      <div className="pagination-info">
        <p aria-live="polite" aria-atomic="true">Đang xem <strong>{startItem}–{endItem}</strong> / {totalItems} hồ sơ</p>
        <label htmlFor={sizeId} className="page-size-label">Hồ sơ mỗi trang
          <select id={sizeId} value={pageSize} onChange={event => dispatch({ type: actionTypes.SET_PAGE_SIZE, payload: Number(event.target.value) })}>
            {pageSizes.map(size => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      </div>
      <nav aria-label="Phân trang hồ sơ" className="pagination-nav">
        <button type="button" aria-label="Trang trước" disabled={page === 1} onClick={() => goToPage(page - 1)}><span aria-hidden="true">←</span></button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(number => (
          <button type="button" key={number} aria-label={`Trang ${number}`} aria-current={page === number ? 'page' : undefined}
            onClick={() => goToPage(number)}>{number}</button>
        ))}
        <button type="button" aria-label="Trang sau" disabled={page === totalPages} onClick={() => goToPage(page + 1)}><span aria-hidden="true">→</span></button>
      </nav>
    </div>
  );
}
