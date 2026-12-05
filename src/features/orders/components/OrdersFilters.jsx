import { Search } from "lucide-react";

import { Button, Select } from "../../../components/ui";
import {
  ORDER_GOVERNORATE_FILTER_OPTIONS,
  ORDER_KIND_FILTER_OPTIONS,
  ORDER_STATUS_FILTER_OPTIONS,
} from "../data/ordersData";

function OrdersFilters({ filters, onChange, onReset }) {
  function handleChange(key) {
    return (event) => onChange(key, event.target.value);
  }

  return (
    <div className="rounded-3xl bg-surface p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* فلتر حالة الطلب */}
        <Select
          name="status"
          label="حالة الطلب"
          value={filters.status}
          onChange={handleChange("status")}
          options={ORDER_STATUS_FILTER_OPTIONS}
        />

        {/* فلتر نوع الطلب */}
        <Select
          name="kind"
          label="نوع الطلب"
          value={filters.kind}
          onChange={handleChange("kind")}
          options={ORDER_KIND_FILTER_OPTIONS}
        />

        {/* فلتر المحافظة */}
        <Select
          name="governorate"
          label="المحافظة"
          value={filters.governorate}
          onChange={handleChange("governorate")}
          options={ORDER_GOVERNORATE_FILTER_OPTIONS}
        />

        {/* البحث برقم الطلب أو اسم العميل */}
        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="orders-search"
            className="text-sm font-semibold text-text-primary"
          >
            بحث
          </label>

          <div className="relative">
            <input
              id="orders-search"
              type="search"
              value={filters.q}
              onChange={handleChange("q")}
              placeholder="رقم الطلب أو اسم العميل..."
              className="min-h-11 w-full rounded-xl border border-border-neutral bg-bg-surface px-3 py-2 pl-10 text-sm text-text-primary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
            />

            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
          </div>
        </div>

        {/* الفترة الزمنية: من */}
        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="orders-from"
            className="text-sm font-semibold text-text-primary"
          >
            من تاريخ
          </label>

          <input
            id="orders-from"
            type="date"
            value={filters.from}
            onChange={handleChange("from")}
            className="min-h-11 w-full rounded-xl border border-border-neutral bg-bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
          />
        </div>

        {/* الفترة الزمنية: إلى */}
        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="orders-to"
            className="text-sm font-semibold text-text-primary"
          >
            إلى تاريخ
          </label>

          <input
            id="orders-to"
            type="date"
            value={filters.to}
            onChange={handleChange("to")}
            className="min-h-11 w-full rounded-xl border border-border-neutral bg-bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button type="button" variant="outline" size="sm" onClick={onReset}>
          إعادة تعيين الفلاتر
        </Button>
      </div>
    </div>
  );
}

export default OrdersFilters;
