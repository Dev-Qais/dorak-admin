import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import useOrders from "../../../../hooks/orders/useOrders";
import OrdersPagination from "./OrdersPagination";

const PAGE_SIZE = 5;

const statusStyles = {
  Pending_Contact: "bg-status-warning-bg text-status-warning",
  Confirmed: "bg-status-info-bg text-status-info",
  Out_for_Delivery: "bg-status-info-bg text-status-info",
  Rental_Active: "bg-status-info-bg text-status-info",
  Returned_Completed: "bg-admin text-text-muted",
  Purchased_Completed: "bg-success-bg text-success",
  Cancelled: "bg-admin text-text-muted",
};

const statusLabels = {
  Pending_Contact: "بانتظار التواصل",
  Confirmed: "مؤكد",
  Out_for_Delivery: "مع المندوب",
  Rental_Active: "إيجار نشط",
  Returned_Completed: "مكتمل - مُرجع",
  Purchased_Completed: "مكتمل - مُشترى",
  Cancelled: "ملغي",
};

const kindLabels = {
  rent: "إيجار",
  buy: "شراء",
  buy_after_trial: "شراء بعد تجربة",
};

function formatPrice(price) {
  return `${Number(price ?? 0).toLocaleString("en-US")} ل.س`;
}

function RentalPurchaseOrders({ governorate, onTotalChange }) {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const params = {
    page,
    limit: PAGE_SIZE,
    ...(governorate && { governorate }),
  };

  const { data, isLoading, isError, error, refetch, isFetching } =
    useOrders(params);

  const orders = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  useEffect(() => {
    onTotalChange?.(total);
  }, [total, onTotalChange]);

  function handleOpenOrder(order) {
    navigate(`/orders/${order.id}`);
  }

  if (isLoading) {
    return (
      <div className="py-12 text-center text-sm text-text-muted">
        جارٍ تحميل الطلبات...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center">
        <p className="mb-3 text-sm text-red-600">
          {error?.response?.data?.message || "حدث خطأ أثناء تحميل الطلبات"}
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
              <th className="px-4">العميل</th>
              <th className="px-4">المحافظة</th>
              <th className="px-4">النوع</th>
              <th className="px-4">الإجمالي</th>
              <th className="px-4">الحالة</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => handleOpenOrder(order)}
                title="اضغط لعرض تفاصيل الطلب"
                className="h-14 cursor-pointer border-b border-border-neutral text-sm transition-colors hover:bg-admin/50"
              >
                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  #{order.orderNumber}
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {order.customer?.name ?? "—"}
                </td>

                <td className="whitespace-nowrap px-4 text-text-muted">
                  {order.governorate}
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-md px-3 py-1 text-xs font-semibold ${
                      order.kind === "buy"
                        ? "bg-accent-purple-soft text-accent-purple"
                        : order.kind === "buy_after_trial"
                          ? "bg-brand-primary-soft text-brand-primary"
                          : "bg-status-info-bg text-status-info"
                    }`}
                  >
                    {kindLabels[order.kind] ?? order.kind}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {formatPrice(order.grandTotal)}
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[order.status] ?? "bg-admin text-text-muted"
                    }`}
                  >
                    {statusLabels[order.status] ?? order.status}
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
                  لا توجد طلبات في هذه المحافظة حالياً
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

export default RentalPurchaseOrders;
