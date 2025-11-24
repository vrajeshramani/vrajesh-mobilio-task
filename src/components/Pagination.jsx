import React, { useMemo } from 'react';
import { PAGE_SIZES } from '../constants';

const Pagination = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const totalPages = Math.ceil(totalItems / Math.max(pageSize, 1)) || 1;

  const pageNumbers = useMemo(() => {
    if (totalPages <= 6) {
      // Just show all pages if small
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];
    const delta = 1; // how many pages to show around current
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);

    if (left > 2) {
      pages.push("left-ellipsis");
    }

    for (let page = left; page <= right; page += 1) {
      pages.push(page);
    }

    if (right < totalPages - 1) {
      pages.push("right-ellipsis");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }
    
    return pages;
  }, [currentPage, totalPages]);

  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalItems);

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination">
      <div className="pagination-left">
        <label className="page-size-label">
          Rows per page
          <select
            value={pageSize}
            onChange={(e) => {
              onPageSizeChange(Number(e.target.value));
              onPageChange(1);
            }}
          >
            {PAGE_SIZES.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>

        <span className="range-label">
          Showing{" "}
          <strong>
            {startIndex}-{endIndex}
          </strong>{" "}
          of <strong>{totalItems}</strong>
        </span>
      </div>

      <div className="page-controls">
        <button
          type="button"
          className="page-button page-arrow"
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          ‹
        </button>

        {pageNumbers.map((item, index) => {
          if (item === "left-ellipsis" || item === "right-ellipsis") {
            return (
              <span key={item} className="page-button is-ellipsis">
                …
              </span>
            );
          }

          const page = item;
          const isActive = page === currentPage;

          return (
            <button
              key={`page-${page}`}
              type="button"
              className={`page-button ${isActive ? "active" : ""}`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          className="page-button page-arrow"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default React.memo(Pagination);
