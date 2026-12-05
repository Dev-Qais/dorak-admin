import { Badge, Button, Modal } from "../../../components/ui";
import useOrder from "../../../hooks/orders/useOrder";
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

// حقول العرض تُقرأ بشكل مرن لأن الباك إند قد يسمّي الحقل بأكثر من اسم
function pick(...values) {
  return values.find((value) => value !== undefined && value !== null);
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-semibold text-text-muted">{label}</span>
      <span className="text-sm font-bold text-text-primary">
        {value || "—"}
      </span>
    </div>
  );
}

function OrderDetailsModal({ order, onClose, onChangeStatus }) {
  const { data, isLoading, isError, error } = useOrder(order?.id);

  if (!order) return null;

  // نعتمد بيانات الجدول كقيمة مبدئية حتى وصول تفاصيل الطلب من الباك إند
  const details = data ?? order;
  const status = details.status ?? order.status;
  const items = pick(details.items, details.lines, details.orderItems) ?? [];
  const customer = details.customer ?? {};
  const canChangeStatus =
    getAllowedNextStatuses(status, details.kind).length > 0;

  return (
    <Modal
      isOpen={Boolean(order)}
      onClose={onClose}
      title={`تفاصيل الطلب #${details.orderNumber ?? order.orderNumber}`}
      description={`تاريخ الطلب: ${formatOrderDate(details.createdAt)}`}
      size="product"
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            إغلاق
          </Button>

          <Button
            type="button"
            disabled={!canChangeStatus}
            onClick={() => onChangeStatus({ ...order, ...details })}
          >
            تغيير الحالة
          </Button>
        </div>
      }
    >
      {isError ? (
        <p className="py-10 text-center text-sm text-red-600">
          {error?.response?.data?.message || "تعذر تحميل تفاصيل هذا الطلب."}
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {/* الحالة ونوع الطلب */}
          <div className="flex flex-wrap items-center gap-3 border-b border-border-neutral pb-4">
            <Badge
              variant={ORDER_STATUS_VARIANTS[status] ?? "neutral"}
              size="lg"
            >
              {ORDER_STATUS_LABELS[status] ?? status}
            </Badge>

            <Badge
              variant={ORDER_KIND_VARIANTS[details.kind] ?? "neutral"}
              size="lg"
            >
              {ORDER_KIND_LABELS[details.kind] ?? details.kind}
            </Badge>

            {isLoading && (
              <span className="text-xs text-text-muted">
                جارٍ تحميل التفاصيل...
              </span>
            )}
          </div>

          {/* بيانات العميل والتوصيل */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="اسم العميل" value={customer.name} />
            <InfoRow label="رقم الهاتف" value={customer.phone} />
            <InfoRow label="البريد الإلكتروني" value={customer.email} />
            <InfoRow
              label="المحافظة"
              value={
                ORDER_GOVERNORATE_LABELS[details.governorate] ??
                details.governorate
              }
            />
            <InfoRow
              label="أجور التوصيل"
              value={formatOrderPrice(details.deliveryFee)}
            />
            <InfoRow
              label="الإجمالي النهائي"
              value={formatOrderPrice(details.grandTotal)}
            />
          </div>

          <InfoRow
            label="تفاصيل العنوان"
            value={pick(details.addressDetails, details.address)}
          />

          {/* عناصر الطلب */}
          <div>
            <p className="mb-2 text-sm font-bold text-text-primary">
              عناصر الطلب ({items.length})
            </p>

            {items.length === 0 ? (
              <p className="rounded-2xl bg-admin px-4 py-5 text-center text-xs text-text-muted">
                لا توجد عناصر مرفقة بهذا الطلب.
              </p>
            ) : (
              <ul className="divide-y divide-border-neutral rounded-2xl border border-border-neutral">
                {items.map((item, index) => {
                  const itemKind = pick(item.type, item.kind);

                  return (
                    <li
                      key={pick(item.id, index)}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                    >
                      <span className="text-sm font-bold text-text-primary">
                        {pick(
                          item.productName,
                          item.title,
                          item.name,
                          item.product?.name,
                        ) ?? "—"}
                      </span>

                      <div className="flex items-center gap-3">
                        {itemKind && (
                          <Badge
                            variant={ORDER_KIND_VARIANTS[itemKind] ?? "neutral"}
                          >
                            {ORDER_KIND_LABELS[itemKind] ?? itemKind}
                          </Badge>
                        )}

                        <span className="text-sm font-bold text-text-primary">
                          {formatOrderPrice(
                            pick(item.price, item.unitPrice, item.total),
                          )}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default OrderDetailsModal;
