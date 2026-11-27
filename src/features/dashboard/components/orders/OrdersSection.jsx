import { useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

import RentalPurchaseOrders, {
  rentalPurchaseOrders,
} from "./RentalPurchaseOrders";

import B2BOrders, { b2bOrders } from "./B2BOrders";
import { Button } from "../../../../components/ui";

const governorates = ["كل المحافظات", "حلب", "دمشق", "اللاذقية", "حمص"];

const tabs = [
  { id: "b2b", label: "طلبات السهرات والجهات", count: 6 },
  { id: "orders", label: "طلبات الإيجار والشراء", count: 14 },
];

const PAGE_SIZE = 5;

function OrdersSection() {
  const [activeTab, setActiveTab] = useState("orders");
  const [governorate, setGovernorate] = useState("كل المحافظات");
  const [currentPage, setCurrentPage] = useState(1);

  const sourceOrders = activeTab === "b2b" ? b2bOrders : rentalPurchaseOrders;

  const filteredOrders = useMemo(() => {
    return sourceOrders.filter((order) => {
      return (
        governorate === "كل المحافظات" || order.governorate === governorate
      );
    });
  }, [sourceOrders, governorate]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleGovernorateChange = (event) => {
    setGovernorate(event.target.value);
    setCurrentPage(1);
  };

  return (
    <section
      aria-label="الطلبات"
      className="min-w-0 rounded-2xl border border-border-neutral bg-surface p-4 shadow-card sm:p-6"
    >
      {/* Header */}
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Tabs: right side in RTL */}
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

        {/* Governorate Filter: left side in RTL */}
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
      </div>

      {/* Active Tab Table */}
      {activeTab === "orders" ? (
        <RentalPurchaseOrders orders={currentOrders} />
      ) : (
        <B2BOrders orders={currentOrders} />
      )}

      {/* Pagination */}
      <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-text-muted">
          عرض {currentOrders.length} من {filteredOrders.length} طلبات
        </p>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            aria-label="الصفحة السابقة"
          >
            السابق
          </Button>

          <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-brand-primary px-3 text-sm font-semibold text-white">
            {currentPage}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            aria-label="الصفحة التالية"
          >
            التالي
          </Button>
        </div>
      </div>
    </section>
  );
}

export default OrdersSection;
