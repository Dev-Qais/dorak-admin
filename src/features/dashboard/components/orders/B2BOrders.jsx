const statusStyles = {
  "بانتظار التواصل": "bg-status-warning-bg text-status-warning",
  مؤكد: "bg-success-bg text-success",
  "مع المندوب": "bg-status-info-bg text-status-info",
  "مكتمل - مُرجع": "bg-admin text-text-muted",
};

export const b2bOrders = [
  {
    id: "EVT-206",
    name: "مقهى اللمة",
    governorate: "حلب",
    type: "اشتراك B2B",
    count: 30,
    status: "بانتظار التواصل",
  },
  {
    id: "EVT-205",
    name: "سهرة عائلة ديب",
    governorate: "دمشق",
    type: "تنظيم سهرة",
    count: 12,
    status: "مؤكد",
  },
  {
    id: "EVT-204",
    name: "شركة نور للبرمجيات",
    governorate: "دمشق",
    type: "فعالية فريق",
    count: 45,
    status: "مع المندوب",
  },
  {
    id: "EVT-203",
    name: "كافيه الرواق",
    governorate: "اللاذقية",
    type: "اشتراك B2B",
    count: 25,
    status: "مكتمل - مُرجع",
  },
  {
    id: "EVT-202",
    name: "جمعية شباب حلب",
    governorate: "حلب",
    type: "تنظيم سهرة",
    count: 20,
    status: "مكتمل - مُرجع",
  },
];

function B2BOrders({ orders }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-neutral">
      <table className="w-full min-w-[850px] border-collapse text-right">
        <thead>
          <tr className="bg-admin text-xs font-semibold text-text-muted">
            <th className="px-4 py-4">رقم الطلب</th>
            <th className="px-4 py-4">الاسم / الجهة</th>
            <th className="px-4 py-4">النوع</th>
            <th className="px-4 py-4">المحافظة</th>
            <th className="px-4 py-4">العدد التقريبي</th>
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
                {order.name}
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <span className="inline-flex rounded-md bg-accent-purple-soft px-3 py-1 text-xs font-semibold text-accent-purple">
                  {order.type}
                </span>
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-text-muted">
                {order.governorate}
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-text-primary">
                {order.count} شخص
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

export default B2BOrders;
