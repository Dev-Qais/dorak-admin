function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

function OrdersPagination({ page, totalPages, total, limit, onPageChange }) {
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  const paginationItems = getPaginationItems(page, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-border-neutral px-5 py-3 sm:flex-row">
      <p className="text-sm text-text-muted">
        عرض {startItem} - {endItem} من {total} طلبات
      </p>

      <div className="flex items-center gap-2" dir="rtl">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-full border border-border-neutral px-3 py-1.5 text-sm font-semibold text-text-muted transition-colors hover:bg-admin disabled:cursor-not-allowed disabled:opacity-50"
        >
          السابق
        </button>

        {paginationItems.map((item, index) =>
          item === "..." ? (
            <span key={`ellipsis-${index}`} className="px-1 text-text-muted">
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-label={`الانتقال إلى الصفحة ${item}`}
              aria-current={page === item ? "page" : undefined}
              className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                page === item
                  ? "bg-text-primary text-white"
                  : "text-text-primary hover:bg-admin"
              }`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded-full border border-border-neutral px-3 py-1.5 text-sm font-semibold text-text-primary transition-colors hover:bg-admin disabled:cursor-not-allowed disabled:opacity-50"
        >
          التالي
        </button>
      </div>
    </div>
  );
}

export default OrdersPagination;
