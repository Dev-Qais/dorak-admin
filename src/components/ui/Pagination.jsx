import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "./Button";

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className = "",
}) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];

    const start = Math.max(1, currentPage - siblingCount);
    const end = Math.min(totalPages, currentPage + siblingCount);

    for (let page = start; page <= end; page++) {
      pages.push(page);
    }

    if (start > 1) {
      pages.unshift("...");
      pages.unshift(1);
    }

    if (end < totalPages) {
      pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav
      aria-label="التنقل بين الصفحات"
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`}
      dir="rtl"
    >
      <Button
        type="button"
        variant="outline"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="الصفحة السابقة"
      >
        السابق
      </Button>

      {getPages().map((page, index) =>
        page === "..." ? (
          <span key={`ellipsis-${index}`} className="px-1 text-text-muted">
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`الصفحة ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`
              flex size-9 items-center justify-center rounded-lg
              text-sm font-semibold transition-colors
              ${
                currentPage === page
                  ? "bg-brand-primary text-white"
                  : "border border-border-neutral text-text-primary hover:bg-brand-primary-soft"
              }
            `}
          >
            {page}
          </button>
        ),
      )}

      <Button
        type="button"
        variant="outline"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="الصفحة التالية"
      >
        التالي
      </Button>
    </nav>
  );
}

export default Pagination;
