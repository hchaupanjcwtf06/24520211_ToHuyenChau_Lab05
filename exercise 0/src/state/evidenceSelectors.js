function normalizeSearch(value) {
  return value.trim().toLocaleLowerCase('vi').normalize('NFD')
    .replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd');
}

/** Derive from source state during render; never synchronize another state array. */
export function filterEvidence(clips, { searchQuery = '', filterTag = 'all', stage = 'all' } = {}) {
  const query = normalizeSearch(searchQuery);
  return clips.filter(clip => {
    const matchesPlayer = filterTag === 'all' || clip.tag === filterTag;
    const matchesStage = stage === 'all' || clip.stage === stage;
    const searchable = normalizeSearch(`${clip.title} ${clip.playerName} ${clip.map} ${clip.view}`);
    return matchesPlayer && matchesStage && (!query || searchable.includes(query));
  });
}
