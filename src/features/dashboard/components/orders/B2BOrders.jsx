import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2, LoaderCircle, X } from "lucide-react";

import useEventRequests from "../../../../hooks/useEventRequests";
import useUpdateEventRequest from "../../../../hooks/useUpdateEventRequest";
import useDeleteEventRequest from "../../../../hooks/useDeleteEventRequest";

import OrdersPagination from "./OrdersPagination";

const PAGE_SIZE = 5;

const statusStyles = {
  new: "bg-status-warning-bg text-status-warning",
  contacted: "bg-status-info-bg text-status-info",
  confirmed: "bg-success-bg text-success",
  done: "bg-success-bg text-success",
  cancelled: "bg-admin text-text-muted",
};

const statusLabels = {
  new: "جديد",
  contacted: "تم التواصل",
  confirmed: "مؤكد",
  done: "مكتمل",
  cancelled: "ملغي",
};

const typeLabels = {
  event: "تنظيم فعالية",
  b2b: "اشتراك B2B",
};

function B2BOrders({ governorate, onTotalChange }) {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [requestToEdit, setRequestToEdit] = useState(null);
  const [requestToDelete, setRequestToDelete] = useState(null);

  const params = {
    page,
    limit: PAGE_SIZE,
    ...(governorate && { governorate }),
  };

  const { data, isLoading, isError, error, refetch, isFetching } =
    useEventRequests(params);

  const updateMutation = useUpdateEventRequest();
  const deleteMutation = useDeleteEventRequest();

  const orders = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  useEffect(() => {
    onTotalChange?.(total);
  }, [total, onTotalChange]);

  const handleOpenRequest = (order) => {
    navigate(`/event-requests/${order.id}`);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      status: formData.get("status"),
      adminNotes: formData.get("adminNotes"),
    };

    try {
      await updateMutation.mutateAsync({
        id: requestToEdit.id,
        payload,
      });

      setRequestToEdit(null);
    } catch (error) {
      console.error("Failed to update event request:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(requestToDelete.id);
      setRequestToDelete(null);
    } catch (error) {
      console.error("Failed to delete event request:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center text-sm text-text-muted">
        جارٍ تحميل طلبات الفعاليات...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center">
        <p className="mb-3 text-sm text-red-600">
          {error?.response?.data?.message ||
            "حدث خطأ أثناء تحميل طلبات الفعاليات"}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl">
        <table className="w-full min-w-[950px] border-collapse text-right">
          <thead>
            <tr className="h-11 bg-admin text-xs font-semibold text-text-muted">
              <th className="px-4">رقم الطلب</th>
              <th className="px-4">الاسم / الجهة</th>
              <th className="px-4">النوع</th>
              <th className="px-4">المحافظة</th>
              <th className="px-4">العدد التقريبي</th>
              <th className="px-4">الحالة</th>
              <th className="px-4 text-center">الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => handleOpenRequest(order)}
                title="عرض تفاصيل الطلب"
                className="h-14 cursor-pointer border-b border-border-neutral text-sm transition hover:bg-brand-primary-soft"
              >
                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  #{order.id?.slice(0, 8)}
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {order.organization || order.name}
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-md px-3 py-1 text-xs font-semibold ${
                      order.requestType === "b2b"
                        ? "bg-accent-purple-soft text-accent-purple"
                        : "bg-brand-primary-soft text-brand-primary"
                    }`}
                  >
                    {typeLabels[order.requestType] ?? order.requestType}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 text-text-muted">
                  {order.governorate}
                </td>

                <td className="whitespace-nowrap px-4 font-semibold text-text-primary">
                  {order.estimatedPeople} شخص
                </td>

                <td className="whitespace-nowrap px-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[order.status] ?? "bg-admin text-text-muted"
                    }`}
                  >
                    {order.statusLabel ||
                      statusLabels[order.status] ||
                      order.status}
                  </span>
                </td>

                <td className="px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      title="تعديل الطلب"
                      aria-label="تعديل الطلب"
                      onClick={(event) => {
                        event.stopPropagation();
                        setRequestToEdit(order);
                      }}
                      className="flex size-9 items-center justify-center rounded-lg bg-status-warning-bg text-status-warning transition hover:opacity-75"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      title="حذف الطلب"
                      aria-label="حذف الطلب"
                      onClick={(event) => {
                        event.stopPropagation();
                        setRequestToDelete(order);
                      }}
                      className="flex size-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-text-muted"
                >
                  لا توجد طلبات فعاليات في هذه المحافظة حالياً
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {total > 0 && (
        <div className="mt-4">
          <OrdersPagination
            page={page}
            totalPages={totalPages}
            total={total}
            limit={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}

      {isFetching && (
        <p className="mt-2 text-left text-xs text-text-muted">
          جارٍ تحديث البيانات...
        </p>
      )}

      {/* Edit Modal */}
      {requestToEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-lg rounded-2xl border border-border-neutral bg-surface p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-text-primary">
                تعديل طلب الفعالية
              </h3>

              <button
                type="button"
                onClick={() => setRequestToEdit(null)}
                className="flex size-9 items-center justify-center rounded-lg text-text-muted transition hover:bg-admin"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-text-primary">
                  حالة الطلب
                </label>

                <select
                  name="status"
                  defaultValue={requestToEdit.status}
                  required
                  className="w-full rounded-xl border border-border-neutral bg-admin px-4 py-3 text-sm text-text-primary outline-none focus:border-brand-primary"
                >
                  <option value="new">جديد</option>
                  <option value="contacted">تم التواصل</option>
                  <option value="confirmed">مؤكد</option>
                  <option value="done">مكتمل</option>
                  <option value="cancelled">ملغي</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-text-primary">
                  ملاحظة الأدمن
                </label>

                <textarea
                  name="adminNotes"
                  defaultValue={requestToEdit.adminNotes ?? ""}
                  maxLength={2000}
                  rows={4}
                  placeholder="أضف ملاحظة داخلية..."
                  className="w-full resize-y rounded-xl border border-border-neutral bg-admin px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-brand-primary"
                />
              </div>
            </div>

            {updateMutation.isError && (
              <p className="mt-4 text-sm text-red-600">
                {updateMutation.error?.response?.data?.message ||
                  "تعذر تعديل الطلب. تحقق من الحالة وحاول مجدداً."}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRequestToEdit(null)}
                disabled={updateMutation.isPending}
                className="rounded-full border border-border-neutral px-5 py-2.5 text-sm font-semibold text-text-primary transition hover:bg-admin"
              >
                إلغاء
              </button>

              <button
                type="submit"
                disabled={updateMutation.isPending}
                className="flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {updateMutation.isPending && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                حفظ التعديلات
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      {requestToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-border-neutral bg-surface p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mb-2 text-lg font-bold text-text-primary">
              تأكيد حذف الطلب
            </h3>

            <p className="mb-6 text-sm leading-7 text-text-muted">
              هل أنت متأكد من حذف طلب{" "}
              <strong className="text-text-primary">
                {requestToDelete.organization || requestToDelete.name}
              </strong>
              ؟ لا يمكن التراجع عن هذه العملية.
            </p>

            {deleteMutation.isError && (
              <p className="mb-4 text-sm text-red-600">
                {deleteMutation.error?.response?.data?.message ||
                  "تعذر حذف الطلب. حاول مرة أخرى."}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => setRequestToDelete(null)}
                className="rounded-full border border-border-neutral px-5 py-2.5 text-sm font-semibold text-text-primary transition hover:bg-admin disabled:opacity-60"
              >
                إلغاء
              </button>

              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {deleteMutation.isPending && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                تأكيد الحذف
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default B2BOrders;
