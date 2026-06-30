import React from "react";
import {
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { Button } from "./Button";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className = "",
}) => {
  if (totalPages <= 1) return null;

  // Generate range of page numbers to show
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, idx) => idx + start);
  };

  const getPageNumbers = () => {
    const totalPageNumbers = siblingCount * 2 + 5; // siblingCount + first + last + current + 2 dots

    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, "...", totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = range(totalPages - rightItemCount + 1, totalPages);
      return [1, "...", ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      return [1, "...", ...middleRange, "...", totalPages];
    }

    return range(1, totalPages);
  };

  const pages = getPageNumbers();

  return (
    <nav
      role="navigation"
      aria-label="Pagination Navigation"
      className={`flex items-center justify-between border-t border-secondary-100 px-4 py-3 sm:px-6 mt-4 ${className}`}
    >
      <div className="flex flex-1 justify-between sm:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>

      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs text-secondary-500 font-sans">
            Showing Page{" "}
            <span className="font-semibold text-secondary-900">
              {currentPage}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-secondary-900">
              {totalPages}
            </span>
          </p>
        </div>

        <div>
          <ul className="inline-flex -space-x-px rounded-xl border border-secondary-200 bg-white shadow-xs overflow-hidden">
            <li>
              <button
                type="button"
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1}
                aria-label="Go to first page"
                className="inline-flex h-9 w-9 items-center justify-center text-secondary-500 hover:bg-secondary-50 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FaAngleDoubleLeft className="h-4 w-4" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
                disabled={currentPage === 1}
                aria-label="Go to previous page"
                className="inline-flex h-9 w-9 items-center justify-center border-l border-secondary-200 text-secondary-500 hover:bg-secondary-50 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FaChevronLeft className="h-4 w-4" />
              </button>
            </li>

            {pages.map((page, idx) => {
              if (page === "...") {
                return (
                  <li key={`ellipsis-${idx}`}>
                    <span className="inline-flex h-9 w-9 items-center justify-center border-l border-secondary-200 text-xs font-semibold text-secondary-400 font-sans">
                      ...
                    </span>
                  </li>
                );
              }

              const isCurrent = page === currentPage;
              return (
                <li key={`page-${page}`}>
                  <button
                    type="button"
                    onClick={() => onPageChange(Number(page))}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`
                      inline-flex h-9 w-9 items-center justify-center border-l border-secondary-200 text-xs font-semibold font-sans transition-colors
                      ${
                        isCurrent
                          ? "bg-primary-50 text-primary-600 border-primary-100 z-10"
                          : "text-secondary-600 hover:bg-secondary-50"
                      }
                    `}
                  >
                    {page}
                  </button>
                </li>
              );
            })}

            <li>
              <button
                type="button"
                onClick={() =>
                  onPageChange(Math.min(currentPage + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                aria-label="Go to next page"
                className="inline-flex h-9 w-9 items-center justify-center border-l border-secondary-200 text-secondary-500 hover:bg-secondary-50 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FaChevronRight className="h-4 w-4" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages}
                aria-label="Go to last page"
                className="inline-flex h-9 w-9 items-center justify-center border-l border-secondary-200 text-secondary-500 hover:bg-secondary-50 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FaAngleDoubleRight className="h-4 w-4" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
