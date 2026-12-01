import { Pencil, Trash2 } from "lucide-react";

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

function CategoriesTable({
  categories = [],
  onEdit,
  onDelete,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  pageLimit = 5,
  onPageChange,
}) {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageLimit + 1;

  const endItem = Math.min(currentPage * pageLimit, totalItems);

  const paginationItems = getPaginationItems(currentPage, totalPages);

  function formatDate(date) {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    }).format(parsedDate);
  }

  return (
    <div className=" overflow-hidden rounded-2xl border border-border-neutral bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-right">
          <thead>
            <tr className="border-b border-border-neutral bg-admin">
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">
                اسم التصنيف
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-text-primary">
                المعرّف (Slug)
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-text-primary">
                المنتجات المرتبطة
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-text-primary">
                تاريخ الإضافة
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-text-primary">
                الإجراءات
              </th>
            </tr>
          </thead>

          <tbody>
            {categories.length > 0 ? (
              categories.map((category) => (
                <tr
                  key={category.id}
                  className="border-b border-border-neutral last:border-0 transition-colors hover:bg-admin/50"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-text-primary">
                    {category.name}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-text-muted">
                    <span dir="ltr">{category.slug}</span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-text-primary">
                    {category.productsCount} منتجات
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-text-muted ">
                    {formatDate(category.createdAt)}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(category)}
                        aria-label={`تعديل ${category.name}`}
                        className="flex size-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(category)}
                        aria-label={`حذف ${category.name}`}
                        className="flex size-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-sm text-text-muted"
                >
                  لا توجد تصنيفات لعرضها حالياً.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-border-neutral px-5 py-3 sm:flex-row">
        {/* ملخص النتائج */}
        <p className="text-sm text-text-muted">
          عرض {startItem} - {endItem} من {totalItems} تصنيفات
        </p>

        {/* أزرار التنقل */}
        <div className="flex items-center gap-2" dir="rtl">
          {/* السابق */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="rounded-full border border-border-neutral px-3 py-1.5 text-sm font-semibold text-text-muted transition-colors hover:bg-admin disabled:cursor-not-allowed disabled:opacity-50"
          >
            السابق
          </button>

          {/* أرقام الصفحات */}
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
                aria-current={currentPage === item ? "page" : undefined}
                className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  currentPage === item
                    ? "bg-text-primary text-white"
                    : "text-text-primary hover:bg-admin"
                }`}
              >
                {item}
              </button>
            ),
          )}

          {/* التالي */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="rounded-full border border-border-neutral px-3 py-1.5 text-sm font-semibold text-text-primary transition-colors hover:bg-admin disabled:cursor-not-allowed disabled:opacity-50"
          >
            التالي
          </button>
        </div>
      </div>
    </div>
  );
}

export default CategoriesTable;
