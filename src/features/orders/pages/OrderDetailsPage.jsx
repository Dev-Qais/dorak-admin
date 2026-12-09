import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  RefreshCcw,
  Package,
  UserRound,
  MapPin,
  CalendarDays,
  Receipt,
} from "lucide-react";

import { Badge, Button, SectionHeading } from "../../../components/ui";
import useOrder from "../../../hooks/orders/useOrder";

import OrderStatusModal from "../components/OrderStatusModal";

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

function InfoCard({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-border-neutral bg-surface p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon size={18} className="text-brand-primary" />
        <h3 className="font-bold text-text-primary">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-semibold text-text-muted">{label}</span>
      <span className="break-words text-sm font-bold text-text-primary">
        {value || "—"}
      </span>
    </div>
  );
}

function OrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [orderToUpdate, setOrderToUpdate] = useState(null);

  const { data, isLoading, isError, error, refetch } = useOrder(id);

  const order = data?.order ?? data;

  if (isLoading) {
    return (
      <div className="rounded-3xl bg-surface px-6 py-20 text-center text-sm text-text-muted">
        جارٍ تحميل تفاصيل الطلب...
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="rounded-3xl bg-surface px-6 py-16 text-center shadow-sm">
        <p className="mb-4 text-sm text-red-600">
          {error?.response?.data?.message ||
            "تعذر العثور على تفاصيل هذا الطلب."}
        </p>

        <div className="flex justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/orders")}
          >
            العودة للطلبات
          </Button>

          <Button type="button" onClick={() => refetch()}>
            إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  const items = order.items ?? order.lines ?? order.orderItems ?? [];
  const customer = order.customer ?? {};

  const canChangeStatus =
    getAllowedNextStatuses(order.status, order.kind).length > 0;

  function handleChangeStatus() {
    setOrderToUpdate(order);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => navigate("/orders")}
              aria-label="العودة للطلبات"
              className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-neutral transition hover:bg-admin"
            >
              <ArrowRight size={20} />
            </button>

            <SectionHeading
              title={`تفاصيل الطلب #${order.orderNumber ?? order.id}`}
              description={`تاريخ إنشاء الطلب: ${formatOrderDate(order.createdAt)}`}
              size="lg"
            />
          </div>

          <Button
            type="button"
            onClick={handleChangeStatus}
            disabled={!canChangeStatus}
            title={
              canChangeStatus
                ? undefined
                : "الطلب في حالة نهائية ولا يمكن تغيير حالته"
            }
          >
            <RefreshCcw size={16} />
            تغيير الحالة
          </Button>
        </div>

        {/* Order Status */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-neutral bg-surface p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={ORDER_STATUS_VARIANTS[order.status] ?? "neutral"}
              size="lg"
            >
              {ORDER_STATUS_LABELS[order.status] ?? order.status}
            </Badge>

            <Badge
              variant={ORDER_KIND_VARIANTS[order.kind] ?? "neutral"}
              size="lg"
            >
              {ORDER_KIND_LABELS[order.kind] ?? order.kind}
            </Badge>
          </div>

          <span className="text-xs text-text-muted">
            رقم الطلب: #{order.orderNumber}
          </span>
        </section>

        {/* Customer Information */}
        <InfoCard icon={UserRound} title="بيانات العميل">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="اسم العميل" value={customer.name} />
            <InfoRow label="رقم الهاتف" value={customer.phone} />
            <InfoRow label="البريد الإلكتروني" value={customer.email} />
          </div>
        </InfoCard>

        {/* Delivery Information */}
        <InfoCard icon={MapPin} title="معلومات التوصيل">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow
              label="المحافظة"
              value={
                ORDER_GOVERNORATE_LABELS[order.governorate] ?? order.governorate
              }
            />

            <InfoRow
              label="تفاصيل العنوان"
              value={order.addressDetails ?? order.address}
            />

            <InfoRow
              label="أجور التوصيل"
              value={formatOrderPrice(order.deliveryFee)}
            />
          </div>
        </InfoCard>

        {/* Order Items */}
        <InfoCard icon={Package} title={`عناصر الطلب (${items.length})`}>
          {items.length === 0 ? (
            <p className="rounded-xl bg-admin px-4 py-8 text-center text-sm text-text-muted">
              لا توجد عناصر مرفقة بهذا الطلب.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-right">
                <thead>
                  <tr className="border-b border-border-neutral text-xs text-text-muted">
                    <th className="px-3 py-3">المنتج</th>
                    <th className="px-3 py-3">النوع</th>
                    <th className="px-3 py-3">السعر</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item, index) => {
                    const itemKind = item.type ?? item.kind;

                    return (
                      <tr
                        key={item.id ?? index}
                        className="border-b border-border-neutral last:border-0"
                      >
                        <td className="px-3 py-4 text-sm font-bold text-text-primary">
                          {item.productName ??
                            item.title ??
                            item.name ??
                            item.product?.name ??
                            "—"}
                        </td>

                        <td className="px-3 py-4">
                          {itemKind ? (
                            <Badge
                              variant={
                                ORDER_KIND_VARIANTS[itemKind] ?? "neutral"
                              }
                            >
                              {ORDER_KIND_LABELS[itemKind] ?? itemKind}
                            </Badge>
                          ) : (
                            "—"
                          )}
                        </td>

                        <td className="whitespace-nowrap px-3 py-4 text-sm font-bold text-text-primary">
                          {formatOrderPrice(
                            item.price ?? item.unitPrice ?? item.total,
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </InfoCard>

        {/* Order Summary */}
        <InfoCard icon={Receipt} title="ملخص الطلب">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <InfoRow
              label="الإجمالي"
              value={formatOrderPrice(order.subtotal)}
            />

            <InfoRow
              label="أجور التوصيل"
              value={formatOrderPrice(order.deliveryFee)}
            />

            <InfoRow
              label="الإجمالي النهائي"
              value={formatOrderPrice(order.grandTotal)}
            />
          </div>
        </InfoCard>

        <div className="flex items-center gap-2 text-xs text-text-muted">
          <CalendarDays size={15} />
          آخر عرض للطلب
        </div>
      </div>

      <OrderStatusModal
        key={orderToUpdate?.id}
        order={orderToUpdate}
        onClose={() => setOrderToUpdate(null)}
      />
    </>
  );
}

export default OrderDetailsPage;
