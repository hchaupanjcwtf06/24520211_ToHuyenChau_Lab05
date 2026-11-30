import { useId } from 'react';
import { useAppDispatch, useAppState } from '../context/useAppContext.js';
import { actionTypes, playerTags, stages } from '../state/initialState.js';
import { playerLabels, stageLabels } from '../data/evidence.js';

export function EvidenceFilters() {
  const { searchQuery, filterTag, stage } = useAppState();
  const dispatch = useAppDispatch();
  const searchId = useId();
  const stageId = useId();

  return (
    <section className="filter-bar" aria-label="Bộ lọc tư liệu">
      <div className="search-field">
        <label htmlFor={searchId}>Tìm kiếm hồ sơ</label>
        <div className="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
          <input id={searchId} type="search" placeholder="Tiêu đề, tuyển thủ, bản đồ…" value={searchQuery}
            onChange={event => dispatch({ type: actionTypes.SET_QUERY, payload: event.target.value })} />
        </div>
      </div>
      <div className="stage-field">
        <label htmlFor={stageId}>Vòng đấu</label>
        <select id={stageId} value={stage} onChange={event => dispatch({ type: actionTypes.SET_STAGE, payload: event.target.value })}>
          {stages.map(value => <option key={value} value={value}>{stageLabels[value]}</option>)}
        </select>
      </div>
      <fieldset className="player-filter">
        <legend>Tuyển thủ</legend>
        <div className="player-buttons">
          {playerTags.map(tag => <button type="button" key={tag} aria-pressed={filterTag === tag}
            onClick={() => dispatch({ type: actionTypes.SET_PLAYER, payload: tag })}>
            {tag === 'all' ? 'Tất cả' : playerLabels[tag]}
          </button>)}
        </div>
      </fieldset>
    </section>
  );
}
