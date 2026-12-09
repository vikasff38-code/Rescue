export default function Pagination({ pageNumber, totalPages, onPrev, onNext }) {
  const pageCount = totalPages || 1;

  return (
    <nav className="pagination" aria-label="Student list pages">
      <button
        className="btn btn-ghost pagination-button"
        type="button"
        onClick={onPrev}
        disabled={pageNumber === 0}
      >
        <span aria-hidden="true">←</span> Prev
      </button>
      <span className="page-indicator" aria-live="polite">
        Page {pageNumber + 1} of {pageCount}
      </span>
      <button
        className="btn btn-ghost pagination-button"
        type="button"
        onClick={onNext}
        disabled={pageNumber >= totalPages - 1}
      >
        Next <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
