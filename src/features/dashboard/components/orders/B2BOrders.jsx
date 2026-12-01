import { useEffect, useState } from "react";
import useEventRequests from "../../../../hooks/useEventRequests";
import OrdersPagination from "./OrdersPagination";

const PAGE_SIZE = 5;

const statusStyles = {
  new: "bg-status-warning-bg text-status-warning",
  contacted: "bg-status-info-bg text-status-info",
  confirmed: "bg-success-bg text-success",
  done: "bg-success-bg text-success",
  cancelled: "bg-admin text-text-muted",
};

const typeLabels = {
  event: "تنظيم فعالية",
  b2b: "اشتراك B2B",
};

function B2BOrders({ governorate, onTotalChange }) {
  const [page, setPage] = useState(1);

  const params = {
    page,
    limit: PAGE_SIZE,
    ...(governorate && { governorate }),
  };

  const { data, isLoading, isError, error, refetch, isFetching } =
    useEventRequests(params);

  const orders = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  useEffect(() => {
    onTotalChange?.(total);
  }, [total, onTotalChange]);

  if (isLoading) {
    return (
      <div className="py-12 text-center text-sm text-text-muted">
        جارٍ تحميل طلبات الفعاليات...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center">
        <p className="mb-3 text-sm text-red-600">
          {error?.response?.data?.message ||
            "حدث خطأ أثناء تحميل طلبات الفعاليات"}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl">
        <table className="w-full min-w-[850px] border-collapse text-right">
          <thead>
            <tr className="h-11 bg-admin text-xs font-semibold text-text-muted">
              <th className="px-4">رقم الطلب</th>
              <th className="px-4">الاسم / الجهة</th>
              <th className="px-4">النوع</th>
              <th className="px-4">المحافظة</th>
              <th className="px-4">العدد التقريبي</th>
              <th className="px-4">الحالة</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="h-14 border-b border-border-neutral text-sm transition hover:bg-admin/50"
              >
                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  #{order.id?.slice(0, 8)}
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {order.organization || order.name}
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-md px-3 py-1 text-xs font-semibold ${
                      order.requestType === "b2b"
                        ? "bg-accent-purple-soft text-accent-purple"
                        : "bg-brand-primary-soft text-brand-primary"
                    }`}
                  >
                    {typeLabels[order.requestType] ?? order.requestType}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 text-text-muted">
                  {order.governorate}
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {order.estimatedPeople} شخص
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[order.status] ?? "bg-admin text-text-muted"
                    }`}
                  >
                    {order.statusLabel || order.status}
                  </span>
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-text-muted"
                >
                  لا توجد طلبات فعاليات في هذه المحافظة حالياً
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {total > 0 && (
        <div className="mt-4">
          <OrdersPagination
            page={page}
            totalPages={totalPages}
            total={total}
            limit={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}

      {isFetching && (
        <p className="mt-2 text-left text-xs text-text-muted">
          جارٍ تحديث البيانات...
        </p>
      )}
    </>
  );
}

export default B2BOrders;
