    import { Badge, Modal } from "../../../components/ui";

    function UserHistoryModal({ user, onClose }) {
    if (!user) return null;

    const history = user.history || [];

    return (
        <Modal
        isOpen={Boolean(user)}
        onClose={onClose}
        title={`سجل العميل: ${user.fullName}`}
        description={`${user.governorate} · ${user.phone}`}
        size="product"
        >
        <div>
        
            <div className="flex flex-wrap items-center gap-3 border-b border-border-neutral pb-4">
            <Badge variant="info" size="lg">
                إجمالي الإيجارات: {user.rentedCount}
            </Badge>

            <Badge variant="success" size="lg">
                إجمالي المشتريات: {user.purchasedCount}
            </Badge>
            </div>

        
            {history.length === 0 ? (
            <p className="py-10 text-center text-sm text-text-muted">
                لا توجد معاملات مسجلة لهذا العميل حتى الآن.
            </p>
            ) : (
            <div className="divide-y divide-border-neutral">
                {history.map((item) => {
                const isRent = item.type === "rent";
                const isCompleted = item.status === "completed";

                return (
                    <div
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-2 py-4 sm:grid-cols-[minmax(170px,1.5fr)_72px_105px_88px_125px] sm:gap-3"
                    >
                    
                    <p className="text-sm font-bold text-text-primary">
                        {item.productName}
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
                        {isCompleted ? "مكتمل - مرجع" : "بانتظار التواصل"}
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