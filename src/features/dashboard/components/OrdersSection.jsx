import { useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const orders = [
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

const governorates = ["كل المحافظات", "حلب", "دمشق", "اللاذقية", "حمص"];

const tabs = [
  { id: "orders", label: "طلبات الإيجار والشراء", count: 14 },
  { id: "b2b", label: "طلبات السهرات والجهات", count: 6 },
];

const statusStyles = {
  "بانتظار التواصل": "bg-status-warning-bg text-status-warning",
  مؤكد: "bg-success-bg text-success",
  "مع المندوب": "bg-status-info-bg text-status-info",
  "مكتمل - مُشترى": "bg-success-bg text-success",
  "مكتمل - مُرجع": "bg-admin text-text-muted",
};

function formatPrice(price) {
  return `${price.toLocaleString("en-US")} ل.س`;
}

function OrdersSection() {
  const [activeTab, setActiveTab] = useState("orders");
  const [governorate, setGovernorate] = useState("كل المحافظات");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      return (
        governorate === "كل المحافظات" || order.governorate === governorate
      );
    });
  }, [governorate]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const handleGovernorateChange = (event) => {
    setGovernorate(event.target.value);
    setCurrentPage(1);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <section
      aria-label="الطلبات"
      className="min-w-0 rounded-2xl border border-border-neutral bg-surface p-4 shadow-card sm:p-6"
    >
      {/* Card Header */}
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Governorate Filter */}
        <div className="relative w-full lg:w-[155px]">
          <select
            value={governorate}
            onChange={handleGovernorateChange}
            aria-label="فلترة حسب المحافظة"
            className="h-[38px] w-full appearance-none rounded-lg border border-border-neutral bg-surface py-2 pr-3 pl-9 text-sm text-text-primary outline-none transition focus:border-brand-primary"
          >
            {governorates.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
        </div>

        {/* Tabs */}
        <div className="grid w-full grid-cols-1 gap-1 rounded-xl bg-admin p-1 sm:grid-cols-2 lg:w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`min-h-9 rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === tab.id
                  ? "bg-surface text-brand-primary shadow-sm"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {activeTab === "orders" ? (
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
              {currentOrders.map((order) => (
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

              {currentOrders.length === 0 && (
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
      ) : (
        <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-neutral text-center">
          <p className="font-semibold text-text-primary">
            طلبات السهرات والجهات
          </p>
          <p className="text-sm text-text-muted">
            بيانات هذا القسم ستُربط عند تجهيز مصدر الطلبات الخاص به
          </p>
        </div>
      )}

      {/* Pagination */}
      {activeTab === "orders" && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-text-muted">
            عرض {currentOrders.length} من {filteredOrders.length} طلبات
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              aria-label="الصفحة السابقة"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-neutral text-text-muted transition hover:border-brand-primary hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>

            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-brand-primary px-3 text-sm font-semibold text-white">
              {currentPage}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              aria-label="الصفحة التالية"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-neutral text-text-muted transition hover:border-brand-primary hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default OrdersSection;
