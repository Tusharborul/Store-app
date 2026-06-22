import { useState } from 'react';

export function usePagination(initialPage = 1) {
  const [page, setPage] = useState(initialPage);

  const goTo = (p) => setPage(Math.max(1, p));
  const next = (totalPages) => setPage((p) => Math.min(totalPages, p + 1));
  const prev = () => setPage((p) => Math.max(1, p - 1));
  const reset = () => setPage(1);

  return { page, setPage: goTo, next, prev, reset };
}
