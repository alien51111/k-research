"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import LoadingIcon from "./LoadingIcon";

interface BusinessLandscapePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  totalDocs: number;
  startItem: number;
  endItem: number;
  isLoading?: boolean;
  onPrefetchPage?: (page: number) => void;
}

/**
 * 🎨 BUSINESS LANDSCAPE PAGINATION COMPONENT
 *
 * Features:
 * - Business landscape themed colors (kapita-1)
 * - Simple, subtle hover effects
 * - Clean cursor pointer interactions
 * - Minimal animations for better UX
 * - Responsive design
 * - 2 rows of 4 items (8 per page)
 */
export default function BusinessLandscapePagination({
  currentPage,
  totalPages,
  onPageChange,
  hasNextPage,
  hasPrevPage,
  totalDocs,
  startItem,
  endItem,
  isLoading = false,
  onPrefetchPage,
}: BusinessLandscapePaginationProps) {
  // Don't render if there's only one page or no data
  if (totalPages <= 1) return null;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const delta = 2; // Pages to show around current page
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];

    // Always include first page
    range.push(1);

    // Add pages around current page
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    // Always include last page if it's not already included
    if (totalPages > 1) {
      range.push(totalPages);
    }

    // Add dots where needed
    let prev = 0;
    for (const page of range) {
      if (page - prev > 1) {
        rangeWithDots.push("...");
      }
      rangeWithDots.push(page);
      prev = page;
    }

    return rangeWithDots;
  };

  const pageNumbers = getPageNumbers();

  return (
    <motion.div
      className="flex flex-col items-center space-y-6 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
    >
      {/* Results Summary */}
      <div className="text-sm text-gray-600 text-center">
        <span className="font-medium">
          Showing {startItem}-{endItem} of {totalDocs} issues
        </span>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center space-x-2">
        {/* Previous Button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          onMouseEnter={() => hasPrevPage && onPrefetchPage?.(currentPage - 1)}
          disabled={!hasPrevPage || isLoading}
          aria-label="Go to previous page"
          className={`
            flex items-center px-4 py-2 border text-sm font-medium
            transition-all duration-200 shadow-md cursor-pointer
            ${hasPrevPage && !isLoading
              ? "border-gray-300 text-gray-700 bg-white hover:border-kapita-1 hover:text-kapita-1 hover:shadow-lg"
              : "border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed shadow-sm"
            }
          `}
        >
          <ChevronLeftIcon className="w-4 h-4 mr-1" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Page Numbers */}
        <div className="flex items-center space-x-1">
          {pageNumbers.map((page, index) => {
            if (page === "...") {
              return (
                <span key={`dots-${index}`} className="px-2 py-2 text-gray-500">
                  ...
                </span>
              );
            }

            const pageNumber = page as number;
            const isActive = pageNumber === currentPage;

            return (
              <button
                key={pageNumber}
                onClick={() => onPageChange(pageNumber)}
                onMouseEnter={() => pageNumber !== currentPage && onPrefetchPage?.(pageNumber)}
                disabled={isLoading}
                className={`
                  px-3 py-2 text-sm font-medium border min-w-[40px]
                  transition-all duration-200 shadow-md cursor-pointer
                  ${isActive
                    ? "bg-kapita-1 text-white border-kapita-1 shadow-lg"
                    : isLoading
                      ? "text-gray-400 cursor-not-allowed border-gray-200 bg-gray-50 shadow-sm"
                      : "text-gray-700 border-gray-300 bg-white hover:text-kapita-1 hover:border-kapita-1 hover:shadow-lg"
                  }
                `}
              >
                {isLoading && isActive ? (
                  <LoadingIcon size="small" />
                ) : (
                  pageNumber
                )}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          onMouseEnter={() => hasNextPage && onPrefetchPage?.(currentPage + 1)}
          disabled={!hasNextPage || isLoading}
          aria-label="Go to next page"
          className={`
            flex items-center px-4 py-2 border text-sm font-medium
            transition-all duration-200 shadow-md cursor-pointer
            ${hasNextPage && !isLoading
              ? "border-gray-300 text-gray-700 bg-white hover:border-kapita-1 hover:text-kapita-1 hover:shadow-lg"
              : "border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed shadow-sm"
            }
          `}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRightIcon className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Page Jump (for mobile) */}
      <div className="flex items-center space-x-2 text-sm sm:hidden">
        <label htmlFor="page-select" className="text-gray-600 font-medium">Page</label>
        <select
          id="page-select"
          value={currentPage}
          onChange={(e) => onPageChange(Number(e.target.value))}
          disabled={isLoading}
          aria-label="Select page number"
          className="px-3 py-2 border border-gray-300 bg-white shadow-md transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-kapita-1 focus:shadow-lg"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <option key={page} value={page}>
              {page}
            </option>
          ))}
        </select>
        <span className="text-gray-600 font-medium">of {totalPages}</span>
      </div>
    </motion.div>
  );
}
