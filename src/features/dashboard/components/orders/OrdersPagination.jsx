import { ChevronLeft, ChevronRight } from "lucide-react";

function OrdersPagination({ page, totalPages, total, limit, onPageChange }) {
  if (!totalPages || totalPages <= 1) {
    return (
      <div className="flex justify-end border-t border-border-neutral pt-4">
        <p className="text-xs text-text-muted">
          عرض {total > 0 ? 1 : 0} إلى {total} من أصل {total} طلب
        </p>
      </div>
    );
  }

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-neutral pt-4">
      <p className="text-xs text-text-muted">
        عرض {start} إلى {end} من أصل {total} طلب
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="flex items-center gap-1 rounded-full border border-border-neutral px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-admin disabled:cursor-not-allowed disabled:opacity-40"
        >
          التالي
          <ChevronLeft size={14} />
        </button>

        {pages.map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => onPageChange(number)}
            className={`h-8 min-w-8 rounded-full px-2 text-xs font-semibold transition ${
              page === number
                ? "bg-text-primary text-white"
                : "text-text-muted hover:bg-admin"
            }`}
          >
            {number}
          </button>
        ))}

        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="flex items-center gap-1 rounded-full border border-border-neutral px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-admin disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={14} />
          السابق
        </button>
      </div>
    </div>
  );
}

export default OrdersPagination;
