import { useMemo } from 'react';
import { useAppDispatch, useAppState } from '../context/useAppContext.js';
import { actionTypes } from '../state/initialState.js';
import { filterEvidence } from '../state/evidenceSelectors.js';
import { EvidenceFilters } from './EvidenceFilters.jsx';
import { EvidenceGrid } from './EvidenceGrid.jsx';
import { Pagination } from './Pagination.jsx';
import { paginateEvidence } from '../state/pagination.js';

export function EvidenceArchive() {
  const { evidenceList, searchQuery, filterTag, stage, currentPage, pageSize } = useAppState();
  const dispatch = useAppDispatch();
  const filteredClips = useMemo(() => filterEvidence(evidenceList, { searchQuery, filterTag, stage }),
    [evidenceList, searchQuery, filterTag, stage]);
  const pagination = paginateEvidence(filteredClips, currentPage, pageSize);
  const hasFilters = Boolean(searchQuery || filterTag !== 'all' || stage !== 'all');
  const resetFilters = () => dispatch({ type: actionTypes.RESET_FILTERS });

  return (
    <div className="archive-collection">
      <EvidenceFilters />
      <div className="collection-header">
        <h2>Hồ sơ góc nhìn</h2>
        <div className="collection-summary">
          <p role="status" aria-live="polite" aria-atomic="true"><strong>{filteredClips.length}</strong> hồ sơ <span>/ {evidenceList.length} trong bộ sưu tập</span></p>
          {hasFilters && <button className="clear-filters" type="button" onClick={resetFilters}>Xóa bộ lọc <span aria-hidden="true">×</span></button>}
        </div>
      </div>
      <EvidenceGrid clips={filteredClips} page={currentPage} pageSize={pageSize} onReset={resetFilters} />
      <Pagination pagination={pagination} />
    </div>
  );
}
