import { Pencil, Trash2 } from "lucide-react";

function CategoriesTable({ categories, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-neutral bg-surface shadow-card">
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

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-text-muted">
                    <span dir="ltr">{category.createdAt}</span>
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

      <div className="flex flex-col items-center justify-between gap-3 border-t border-border-neutral px-5 py-4 sm:flex-row">
        <p className="text-sm text-text-muted">
          عرض {categories.length > 0 ? 1 : 0} - {categories.length} من{" "}
          {categories.length} تصنيفات
        </p>

        <span className="text-sm text-text-muted">الصفحة 1 من 1</span>
      </div>
    </div>
  );
}

export default CategoriesTable;
