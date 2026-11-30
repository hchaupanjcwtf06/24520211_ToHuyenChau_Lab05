/** Clamp in the render calculation, not in a corrective effect. Empty lists have one empty page. */
export function paginateEvidence(items, requestedPage = 1, requestedSize = 6) {
  const pageSize = Number.isSafeInteger(requestedSize) && requestedSize > 0 ? requestedSize : 6;
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const validPage = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const page = Math.min(validPage, totalPages);
  const startIndex = (page - 1) * pageSize;

  return {
    page,
    pageSize,
    totalItems,
    totalPages,
    startItem: totalItems === 0 ? 0 : startIndex + 1,
    endItem: Math.min(startIndex + pageSize, totalItems),
    visibleItems: items.slice(startIndex, startIndex + pageSize),
  };
}
