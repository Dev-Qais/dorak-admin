const statusStyles = {
  "بانتظار التواصل": "bg-status-warning-bg text-status-warning",
  مؤكد: "bg-success-bg text-success",
  "مع المندوب": "bg-status-info-bg text-status-info",
  "مكتمل - مُشترى": "bg-success-bg text-success",
  "مكتمل - مُرجع": "bg-admin text-text-muted",
};

export const rentalPurchaseOrders = [
  {
    id: "DRK-1042",
    customer: "سامر الحلبي",
    governorate: "حلب",
    type: "إيجار",
    total: 65000,
    status: "بانتظار التواصل",
  },
  {
    id: "DRK-1041",
    customer: "لينا الشامي",
    governorate: "دمشق",
    type: "شراء",
    total: 450000,
    status: "مؤكد",
  },
  {
    id: "DRK-1040",
    customer: "كريم ناصر",
    governorate: "حلب",
    type: "إيجار",
    total: 70000,
    status: "مع المندوب",
  },
  {
    id: "DRK-1039",
    customer: "نور الهدى",
    governorate: "اللاذقية",
    type: "شراء بعد تجربة",
    total: 140000,
    status: "مكتمل - مُشترى",
  },
  {
    id: "DRK-1038",
    customer: "طارق علي",
    governorate: "حمص",
    type: "إيجار",
    total: 65000,
    status: "مكتمل - مُرجع",
  },
];

function formatPrice(price) {
  return `${price.toLocaleString("en-US")} ل.س`;
}

function RentalPurchaseOrders({ orders }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-neutral">
      <table className="w-full min-w-[850px] border-collapse text-right">
        <thead>
          <tr className="bg-admin text-xs font-semibold text-text-muted">
            <th className="px-4 py-4">رقم الطلب</th>
            <th className="px-4 py-4">العميل</th>
            <th className="px-4 py-4">المحافظة</th>
            <th className="px-4 py-4">النوع</th>
            <th className="px-4 py-4">الإجمالي</th>
            <th className="px-4 py-4">الحالة</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-t border-border-neutral text-sm transition hover:bg-admin/50"
            >
              <td className="whitespace-nowrap px-4 py-4 font-semibold text-text-primary">
                #{order.id}
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-text-primary">
                {order.customer}
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-text-muted">
                {order.governorate}
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <span
                  className={`inline-flex rounded-md px-3 py-1 text-xs font-semibold ${
                    order.type === "شراء"
                      ? "bg-accent-purple-soft text-accent-purple"
                      : order.type === "شراء بعد تجربة"
                        ? "bg-brand-primary-soft text-brand-primary"
                        : "bg-status-info-bg text-status-info"
                  }`}
                >
                  {order.type}
                </span>
              </td>

              <td className="whitespace-nowrap px-4 py-4 font-semibold text-text-primary">
                {formatPrice(order.total)}
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ${
                    statusStyles[order.status] || "bg-admin text-text-muted"
                  }`}
                >
                  {order.status}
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
  );
}

export default RentalPurchaseOrders;
