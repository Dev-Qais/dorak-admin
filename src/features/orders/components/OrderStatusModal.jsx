import { useState } from "react";
import { AlertTriangle, ArrowLeft, Check, PackageCheck } from "lucide-react";

import { Badge, Button, Modal } from "../../../components/ui";
import useUpdateOrderStatus from "../../../hooks/orders/useUpdateOrderStatus";
import {
  FINAL_ORDER_STATUSES,
  ORDER_KIND_LABELS,
  ORDER_STATUS_HINTS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_VARIANTS,
  getAllowedNextStatuses,
  getStatusFlow,
  getStockEffect,
} from "../data/ordersData";

function OrderStatusModal({ order, onClose }) {
  const [selectedStatus, setSelectedStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const updateStatusMutation = useUpdateOrderStatus();

  if (!order) return null;

  // لا نعرض إلا الانتقالات المسموحة من الحالة الحالية وحسب نوع الطلب
  const allowedStatuses = getAllowedNextStatuses(order.status, order.kind);
  const statusFlow = getStatusFlow(order.kind);
  const currentFlowIndex = statusFlow.indexOf(order.status);
  const stockEffect = getStockEffect(selectedStatus, order.kind);

  async function handleSubmit() {
    if (!selectedStatus) return;

    setErrorMessage("");

    try {
      await updateStatusMutation.mutateAsync({
        id: order.id,
        status: selectedStatus,
      });

      onClose();
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message || "تعذر تحديث حالة الطلب، حاول مرة أخرى",
      );
    }
  }

  return (
    <Modal
      isOpen={Boolean(order)}
      onClose={onClose}
      title={`تغيير حالة الطلب #${order.orderNumber}`}
      description={`العميل: ${order.customer?.name ?? "—"} · نوع الطلب: ${
        ORDER_KIND_LABELS[order.kind] ?? order.kind
      }`}
      size="md"
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            إلغاء
          </Button>

          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!selectedStatus || allowedStatuses.length === 0}
            loading={updateStatusMutation.isPending}
          >
            حفظ الحالة
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        {/* مسار حالات الطلب حسب نوعه */}
        <div className="rounded-2xl bg-admin px-4 py-3">
          <p className="mb-2 text-xs font-semibold text-text-muted">
            مسار الطلب
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {statusFlow.map((status, index) => (
              <div key={status} className="flex items-center gap-2">
                {index > 0 && (
                  <ArrowLeft size={14} className="text-text-muted" />
                )}

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    index === currentFlowIndex
                      ? "bg-brand-primary text-white"
                      : index < currentFlowIndex
                        ? "bg-success-bg text-success"
                        : "bg-surface text-text-muted"
                  }`}
                >
                  {ORDER_STATUS_LABELS[status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-text-muted">
          <span>الحالة الحالية:</span>
          <Badge variant={ORDER_STATUS_VARIANTS[order.status] ?? "neutral"}>
            {ORDER_STATUS_LABELS[order.status] ?? order.status}
          </Badge>
        </div>

        {/* الانتقالات المسموحة فقط */}
        {allowedStatuses.length === 0 ? (
          <p className="rounded-2xl bg-admin px-4 py-5 text-center text-sm text-text-muted">
            هذا الطلب وصل إلى حالة نهائية، ولا يمكن تغيير حالته بعد الآن.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-bold text-text-primary">
              الحالة التالية المسموحة
            </p>

            <ul className="flex flex-col gap-2">
              {allowedStatuses.map((status) => {
                const isSelected = selectedStatus === status;

                return (
                  <li key={status}>
                    <button
                      type="button"
                      onClick={() => setSelectedStatus(status)}
                      className={`flex w-full items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-right transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary-soft/50"
                          : "border-border-neutral hover:bg-admin"
                      }`}
                    >
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-text-primary">
                          {ORDER_STATUS_LABELS[status]}
                        </span>

                        <span className="text-xs text-text-muted">
                          {ORDER_STATUS_HINTS[status]}
                        </span>
                      </span>

                      {isSelected && (
                        <Check
                          size={18}
                          className="shrink-0 text-brand-primary"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* أثر الحالة المختارة على المخزون */}
        {selectedStatus && stockEffect && (
          <div className="flex items-start gap-2 rounded-2xl bg-status-info-bg px-4 py-3 text-xs font-semibold text-status-info">
            <PackageCheck size={16} className="mt-0.5 shrink-0" />
            <span>{stockEffect}</span>
          </div>
        )}

        {/* تنبيه عند اختيار حالة نهائية */}
        {FINAL_ORDER_STATUSES.includes(selectedStatus) && (
          <div className="flex items-start gap-2 rounded-2xl bg-status-warning-bg px-4 py-3 text-xs font-semibold text-status-warning">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <span>
              هذه حالة نهائية تُغلق الطلب ولا يمكن التراجع عنها، تأكد من صحة
              الاختيار قبل الحفظ.
            </span>
          </div>
        )}

        {errorMessage && (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
            {errorMessage}
          </p>
        )}
      </div>
    </Modal>
  );
}

export default OrderStatusModal;
