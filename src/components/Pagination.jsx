function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="btn btn-outline"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        ← Попередня
      </button>

      <span className="pagination-info">
        Сторінка <b>{page}</b> з {totalPages}
      </span>

      <button
        className="btn btn-outline"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Наступна →
      </button>
    </div>
  );
}

export default Pagination;
