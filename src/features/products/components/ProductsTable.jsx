import { Package, Pencil, Trash2 } from "lucide-react";
import { CATEGORY_LABELS } from "../data/productsData";
import { Badge, Pagination } from "../../../components/ui";
function ProductsTable({
  products,
  totalCount,
  currentPage,
  totalPages,
  startItem,
  endItem,
  onPageChange,
  onEdit,
  onDelete,
}) {
 
  return (
    <div className="overflow-hidden rounded-2xl border border-border-neutral bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-right">
          <thead>
            <tr className="border-b border-border-neutral bg-admin text-sm font-bold text-text-primary">
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">المنتج</th>
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">النوع</th>
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">التصنيف</th>
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">الإيجار / الشراء</th>
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">المتاح</th>
              <th className="px-5 py-4 text-sm font-semibold text-text-primary">الإجراءات</th>
            </tr>
          </thead>

          <tbody >
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-4 text-center text-text-muted"
                >
                  لا توجد منتجات مطابقة للتصفية الحالية.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const isBundle = product.type === "bundle";
                const isAvailable = Number(product.availableQuantity) > 0;
                const categoryLabel =
                  CATEGORY_LABELS[product.category] || product.category;

                const bundleGamesText =
                  isBundle && Array.isArray(product.games)
                    ? product.games
                        .map((g) => g.name)
                        .filter(Boolean)
                        .join(" · ")
                    : "";

                return (
                  <tr
                    key={product.id}
                    className="border-b border-border-neutral last:border-0 transition-colors hover:bg-admin/50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl  bg-brand-primary-soft text-brand-primary">
                         <Package size={18} />
                        </div>

                        <div>
                          <div className="font-bold text-text-primary">
                            {product.name}
                          </div>
                          {bundleGamesText && (
                            <div className="mt-0.5 text-xs text-text-muted">
                              {bundleGamesText}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      {isBundle ? (
                        <Badge variant="purple">باقة 3 ألعاب</Badge>
                      ) : (
                        <Badge variant="primary">استراتيجية</Badge>
                      )}
                    </td>

                    <td className="px-5 py-4 text-text-muted">
                      {categoryLabel}
                    </td>

                    <td className="px-5 py-4 font-semibold text-text-primary">
                      {Number(product.rentalPrice).toLocaleString("en-US")} /{" "}
                      {Number(product.purchasePrice).toLocaleString("en-US")}{" "}
                      ل.س
                    </td>

                    <td className="px-5 py-4">
                      <Badge variant={isAvailable ? "success" : "danger"}>
                        {isAvailable ? `${product.availableQuantity} متاح` : "0 نفد"}
                      </Badge>
                    </td>

                    <td className="px-5 py-4">
                     <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        aria-label={`تعديل ${product.name}`}
                        className="flex size-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(product)}
                        aria-label={`حذف ${product.name}`}
                        className="flex size-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-100 hover:text-red-600"                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

          
            <div className="flex flex-col items-center justify-between gap-3 border-t border-border-neutral px-6 py-4 text-xs text-text-muted sm:flex-row">
              <span>
                عرض {startItem} إلى {endItem} من أصل {totalCount} منتج
              </span>

              <div className="flex flex-col items-center justify-between gap-3 border-t border-border-neutral px-5 py-4 sm:flex-row">
       

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
      </div>
    </div>
  );
}

export default ProductsTable;