import { Badge, Modal } from "../../../components/ui";
import { useUserHistory } from "../../../hooks/users/useUserHistory";

function UserHistoryModal({ user, onClose }) {
  const { data, isLoading, error } = useUserHistory(user?.id);

  if (!user) return null;

  const history = data?.history || [];
  const fullName = user.fullName || user.name;

  return (
    <Modal
      isOpen={Boolean(user)}
      onClose={onClose}
      title={`سجل العميل: ${fullName}`}
      description={`${user.governorate} · ${user.phone}`}
      size="product"
    >
      <div>
        <div className="flex flex-wrap items-center gap-3 border-b border-border-neutral pb-4">
          <Badge variant="info" size="lg">
            إجمالي الإيجارات: {data?.rentedCount ?? user.rentedCount ?? 0}
          </Badge>
          <Badge variant="success" size="lg">
            إجمالي المشتريات: {data?.purchasedCount ?? user.purchasedCount ?? 0}
          </Badge>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-sm text-text-muted">
            جارٍ تحميل سجل المعاملات...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-sm text-text-muted">
            {error.response?.data?.message ||
              "تعذر تحميل سجل معاملات هذا العميل."}
          </p>
        ) : history.length === 0 ? (
          <p className="py-10 text-center text-sm text-text-muted">
            لا توجد معاملات مسجلة لهذا العميل حتى الآن.
          </p>
        ) : (
          <div className="divide-y divide-border-neutral">
            {history.map((item, index) => {
              const isRent = item.type === "rent";
              const isCompleted = item.status === "completed";

              return (
                <div
                  key={item.id || item.orderNumber || `${item.date}-${index}`}
                  className="grid grid-cols-1 items-center gap-2 py-4 sm:grid-cols-[minmax(170px,1.5fr)_72px_105px_88px_125px] sm:gap-3"
                >
                  <p className="text-sm font-bold text-text-primary">
                    {item.productName || item.title}
                  </p>
                  <div className="sm:flex sm:justify-center">
                    <Badge variant={isRent ? "info" : "purple"}>
                      {isRent ? "إيجار" : "شراء"}
                    </Badge>
                  </div>
                  <p className="text-sm font-bold text-text-primary sm:text-center">
                    {Number(item.price).toLocaleString("en-US")} ل.س
                  </p>
                  <p
                    dir="ltr"
                    className="text-right text-xs text-text-muted sm:text-center"
                  >
                    {item.date}
                  </p>
                  <div className="sm:flex sm:justify-end">
                    <Badge variant={isCompleted ? "success" : "warning"}>
                      {item.statusLabel ||
                        (isCompleted ? "مكتمل - مرجع" : "بانتظار التواصل")}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
}

export default UserHistoryModal;
