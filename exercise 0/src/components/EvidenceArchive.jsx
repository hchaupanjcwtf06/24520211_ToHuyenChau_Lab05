import { useMemo } from 'react';
import { useAppState } from '../context/useAppContext.js';
import { filterEvidence } from '../state/evidenceSelectors.js';
import { EvidenceFilters } from './EvidenceFilters.jsx';
import { EvidenceGrid } from './EvidenceGrid.jsx';
import { Pagination } from './Pagination.jsx';
import { paginateEvidence } from '../state/pagination.js';

export function EvidenceArchive() {
  const { evidenceList, searchQuery, filterTag, stage, currentPage, pageSize } = useAppState();
  const filteredClips = useMemo(() => filterEvidence(evidenceList, { searchQuery, filterTag, stage }),
    [evidenceList, searchQuery, filterTag, stage]);
  const pagination = paginateEvidence(filteredClips, currentPage, pageSize);

  return (
    <div className="archive-collection">
      <EvidenceFilters />
      <div className="collection-header">
        <h2>Hồ sơ góc nhìn</h2>
        <p role="status" aria-live="polite" aria-atomic="true"><strong>{filteredClips.length}</strong> hồ sơ <span>/ {evidenceList.length} trong bộ sưu tập</span></p>
      </div>
      <EvidenceGrid clips={filteredClips} page={currentPage} pageSize={pageSize} />
      <Pagination pagination={pagination} />
    </div>
  );
}
