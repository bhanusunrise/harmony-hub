import React from "react";

interface PaginationProps {
  total: number;     // total count from backend
  limit: number;     // items per page
  offset: number;    // current offset
  onChange: (page: number) => void;
}

export function Pagination({
  total,
  limit,
  offset,
  onChange,
}: PaginationProps) {
  /*
    Calculate current page and total pages
  */
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  /*
    Do not render if only one page
  */
  if (totalPages <= 1) return null;

  /*
    Generate page numbers (simple version)
    You can later optimize to show limited pages (1 ... 5 ... 10)
  */
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between mt-4">
      {/* Left: info */}
      <div className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-medium">
          {offset + 1}
        </span>{" "}
        to{" "}
        <span className="font-medium">
          {Math.min(offset + limit, total)}
        </span>{" "}
        of{" "}
        <span className="font-medium">{total}</span>{" "}
        results
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-1">
        {/* Previous */}
        <button
          onClick={() => onChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Numbers */}
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onChange(page)}
            className={`px-3 py-1.5 text-sm rounded border ${
              page === currentPage
                ? "bg-primary text-white border-primary"
                : "hover:bg-muted"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => onChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}