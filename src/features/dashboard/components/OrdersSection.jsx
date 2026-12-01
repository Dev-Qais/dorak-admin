import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "../../../components/ui";
import RentalPurchaseOrders from "./orders/RentalPurchaseOrders";
import B2BOrders from "./orders/B2BOrders";

const tabs = [
  { id: "orders", label: "طلبات الإيجار والشراء" },
  { id: "b2b", label: "طلبات السهرات والجهات" },
];

function OrdersSection() {
  const [activeTab, setActiveTab] = useState("orders");
  const [governorate, setGovernorate] = useState("");

  const [ordersCount, setOrdersCount] = useState(0);
  const [b2bCount, setB2bCount] = useState(0);

  return (
    <section id="orders-section" className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-row-reverse flex-wrap items-center justify-between gap-4">
        {/* Governorate filter */}
        <div className="relative">
          <select
            value={governorate}
            onChange={(event) => setGovernorate(event.target.value)}
            className="appearance-none rounded-full border border-border-neutral bg-white py-2 pe-9 ps-4 text-sm font-semibold text-text-primary outline-none transition focus:border-brand-primary"
          >
            <option value="">كل المحافظات</option>
            <option value="Aleppo">حلب</option>
            <option value="Damascus">دمشق</option>
            <option value="Latakia">اللاذقية</option>
            <option value="Homs">حمص</option>
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 rounded-full bg-admin p-1">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setActiveTab(tab.id)}
              className={`border-transparent px-4 ${
                activeTab === tab.id
                  ? "bg-white text-text-primary shadow-sm hover:bg-white"
                  : "bg-transparent text-text-muted hover:bg-white/60"
              }`}
            >
              {tab.label} ({tab.id === "orders" ? ordersCount : b2bCount})
            </Button>
          ))}
        </div>
      </div>

      {activeTab === "orders" ? (
        <RentalPurchaseOrders
          key={`orders-${governorate}`}
          governorate={governorate}
          onTotalChange={setOrdersCount}
        />
      ) : (
        <B2BOrders
          key={`b2b-${governorate}`}
          governorate={governorate}
          onTotalChange={setB2bCount}
        />
      )}
    </section>
  );
}

export default OrdersSection;
