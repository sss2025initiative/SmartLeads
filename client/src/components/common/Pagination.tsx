import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IPaginationMeta } from '../../types';

interface PaginationProps {
  pagination: IPaginationMeta;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ pagination, onPageChange }) => {
  const { currentPage, totalPages, totalRecords, limit, hasNextPage, hasPrevPage } = pagination;

  if (totalPages <= 1) return null;

  // Generate page numbers to show
  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 3) pages.push('...');

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push('...');

      pages.push(totalPages);
    }

    return pages;
  };

  const startRecord = (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalRecords);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      {/* Record info */}
      <p className="text-sm text-surface-500 dark:text-surface-400">
        Showing{' '}
        <span className="font-medium text-surface-700 dark:text-surface-200">
          {startRecord}
        </span>{' '}
        to{' '}
        <span className="font-medium text-surface-700 dark:text-surface-200">
          {endRecord}
        </span>{' '}
        of{' '}
        <span className="font-medium text-surface-700 dark:text-surface-200">
          {totalRecords}
        </span>{' '}
        results
      </p>

      {/* Page buttons */}
      <nav className="flex items-center gap-1" aria-label="Pagination">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage}
          className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100
            dark:text-surface-400 dark:hover:text-surface-200 dark:hover:bg-surface-700
            disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {getPageNumbers().map((page, index) =>
          typeof page === 'string' ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 py-1 text-sm text-surface-400"
            >
              {page}
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`
                min-w-[36px] h-9 rounded-lg text-sm font-medium transition-all duration-200
                ${
                  page === currentPage
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-700'
                }
              `}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100
            dark:text-surface-400 dark:hover:text-surface-200 dark:hover:bg-surface-700
            disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>
    </div>
  );
};

export default Pagination;
