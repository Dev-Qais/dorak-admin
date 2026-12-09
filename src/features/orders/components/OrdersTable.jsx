import { Eye, RefreshCcw } from "lucide-react";

import { Badge, Button, Pagination } from "../../../components/ui";
import {
  ORDER_GOVERNORATE_LABELS,
  ORDER_KIND_LABELS,
  ORDER_KIND_VARIANTS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_VARIANTS,
  formatOrderDate,
  formatOrderPrice,
  getAllowedNextStatuses,
} from "../data/ordersData";

function OrdersTable({
  orders,
  totalCount,
  currentPage,
  totalPages,
  startItem,
  endItem,
  isLoading,
  isFetching,
  isError,
  error,
  onRetry,
  onPageChange,
  onViewDetails,
  onChangeStatus,
  onRowClick,
}) {
  if (isLoading) {
    return (
      <div className="rounded-3xl bg-surface p-6 py-16 text-center text-sm text-text-muted shadow-sm">
        جارٍ تحميل الطلبات...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl bg-surface p-6 py-14 text-center shadow-sm">
        <p className="mb-3 text-sm text-red-600">
          {error?.response?.data?.message || "حدث خطأ أثناء تحميل الطلبات"}
        </p>

        <Button type="button" size="sm" onClick={onRetry}>
          إعادة المحاولة
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-surface p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-text-primary">
          عدد الطلبات: {totalCount}
        </p>

        {isFetching && (
          <p className="text-xs text-text-muted">جارٍ تحديث البيانات...</p>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl">
        <table className="w-full min-w-[980px] border-collapse text-right">
          <thead>
            <tr className="h-11 bg-admin text-xs font-semibold text-text-muted">
              <th className="px-4">رقم الطلب</th>
              <th className="px-4">العميل</th>
              <th className="px-4">المحافظة</th>
              <th className="px-4">النوع</th>
              <th className="px-4">التاريخ</th>
              <th className="px-4">الإجمالي</th>
              <th className="px-4">الحالة</th>
              <th className="px-4">إجراءات</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => {
              const canChangeStatus =
                getAllowedNextStatuses(order.status, order.kind).length > 0;

              return (
                <tr
                  key={order.id}
                  onClick={() => onRowClick?.(order)}
                  title="اضغط لعرض تفاصيل الطلب"
                  className="h-16 cursor-pointer border-b border-border-neutral text-sm transition-colors hover:bg-admin/50"
                >
                  <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                    #{order.orderNumber}
                  </td>

                  <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                    {order.customer?.name ?? "—"}
                  </td>

                  <td className="whitespace-nowrap px-4 text-text-muted">
                    {ORDER_GOVERNORATE_LABELS[order.governorate] ??
                      order.governorate ??
                      "—"}
                  </td>

                  <td className="whitespace-nowrap px-4">
                    <Badge
                      variant={ORDER_KIND_VARIANTS[order.kind] ?? "neutral"}
                    >
                      {ORDER_KIND_LABELS[order.kind] ?? order.kind}
                    </Badge>
                  </td>

                  <td
                    dir="ltr"
                    className="whitespace-nowrap px-4 text-right text-xs text-text-muted"
                  >
                    {formatOrderDate(order.createdAt)}
                  </td>

                  <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                    {formatOrderPrice(order.grandTotal)}
                  </td>

                  <td className="whitespace-nowrap px-4">
                    <Badge
                      variant={ORDER_STATUS_VARIANTS[order.status] ?? "neutral"}
                      size="lg"
                    >
                      {ORDER_STATUS_LABELS[order.status] ?? order.status}
                    </Badge>
                  </td>

                  <td className="whitespace-nowrap px-4">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(event) => {
                          event.stopPropagation();
                          onViewDetails(order);
                        }}
                      >
                        <Eye size={15} />
                        تفاصيل
                      </Button>

                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={!canChangeStatus}
                        title={
                          canChangeStatus
                            ? undefined
                            : "الطلب في حالة نهائية ولا يمكن تغيير حالته"
                        }
                        onClick={(event) => {
                          event.stopPropagation();
                          onChangeStatus(order);
                        }}
                      >
                        <RefreshCcw size={15} />
                        تغيير الحالة
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-12 text-center text-sm text-text-muted"
                >
                  لا توجد طلبات مطابقة للفلاتر المحددة
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalCount > 0 && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-text-muted">
            عرض {startItem} - {endItem} من {totalCount} طلب
          </p>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}

export default OrdersTable;
