import { EvidenceCard } from './EvidenceCard.jsx';
import { paginateEvidence } from '../state/pagination.js';
import { EmptyResults } from './EmptyResults.jsx';

export function EvidenceGrid({ clips, page, pageSize = 6, onReset }) {
  const { visibleItems } = paginateEvidence(clips, page, pageSize);

  return (
    <section className="evidence-container" aria-label="Danh sách hồ sơ">
      {visibleItems.length ? (
        <div className="evidence-grid">
          {visibleItems.map(clip => <EvidenceCard key={clip._id} clip={clip} />)}
        </div>
      ) : <EmptyResults onReset={onReset} />}
    </section>
  );
}
