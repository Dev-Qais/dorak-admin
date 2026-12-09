import { useMemo, useState } from "react";

import { Badge, SectionHeading } from "../../../components/ui";
import useDebouncedValue from "../../../hooks/useDebouncedValue";
import useOrders from "../../../hooks/orders/useOrders";

import OrdersFilters from "../components/OrdersFilters";
import OrdersTable from "../components/OrdersTable";
import OrderDetailsModal from "../components/OrderDetailsModal";
import OrderStatusModal from "../components/OrderStatusModal";
import { useNavigate } from "react-router-dom";
import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_VARIANTS,
} from "../data/ordersData";

const ITEMS_PER_PAGE = 10;

const INITIAL_FILTERS = {
  status: "all",
  kind: "all",
  governorate: "all",
  q: "",
  from: "",
  to: "",
};

function OrdersPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingOrder, setViewingOrder] = useState(null);
  const [orderToUpdate, setOrderToUpdate] = useState(null);

  // البحث النصي يُرسل بعد توقف الكتابة لتقليل الطلبات على الباك إند
  const debouncedQuery = useDebouncedValue(filters.q);

  const params = useMemo(
    () => ({
      ...filters,
      q: debouncedQuery,
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    }),
    [filters, debouncedQuery, currentPage],
  );

  const { data, isLoading, isFetching, isError, error, refetch } =
    useOrders(params);

  const navigate = useNavigate();

  function handleOpenOrder(order) {
    navigate(`/orders/${order.id}`);
  }

  const orders = data?.items ?? [];
  const totalCount = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;
  const startItem =
    totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalCount);

  // أي تغيير في الفلاتر يُعيدنا إلى الصفحة الأولى
  function handleFilterChange(key, value) {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  }

  function handleChangeStatus(order) {
    setViewingOrder(null);
    setOrderToUpdate(order);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="حالة الطلبات"
            description="متابعة طلبات الإيجار والشراء وتحديث حالتها حسب مسار الطلب المعتمد"
            size="lg"
          />
        </div>

        {/* اختصارات سريعة لتصفية الطلبات حسب الحالة */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleFilterChange("status", "all")}
          >
            <Badge
              variant={filters.status === "all" ? "primary" : "neutral"}
              size="lg"
            >
              كل الحالات
            </Badge>
          </button>

          {ORDER_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => handleFilterChange("status", status)}
            >
              <Badge
                variant={
                  filters.status === status
                    ? (ORDER_STATUS_VARIANTS[status] ?? "primary")
                    : "neutral"
                }
                size="lg"
              >
                {ORDER_STATUS_LABELS[status]}
              </Badge>
            </button>
          ))}
        </div>

        <OrdersFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        <OrdersTable
          orders={orders}
          totalCount={totalCount}
          currentPage={currentPage}
          totalPages={totalPages}
          startItem={startItem}
          endItem={endItem}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          error={error}
          onRetry={refetch}
          onPageChange={setCurrentPage}
          onViewDetails={setViewingOrder}
          onChangeStatus={handleChangeStatus}
          onRowClick={handleOpenOrder}
        />
      </div>

      {/* نافذة تفاصيل الطلب */}
      <OrderDetailsModal
        order={viewingOrder}
        onClose={() => setViewingOrder(null)}
        onChangeStatus={handleChangeStatus}
      />

      {/* نافذة تغيير حالة الطلب */}
      <OrderStatusModal
        key={orderToUpdate?.id}
        order={orderToUpdate}
        onClose={() => setOrderToUpdate(null)}
      />
    </>
  );
}

export default OrdersPage;
