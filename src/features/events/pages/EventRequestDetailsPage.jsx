import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Building2,
  UserRound,
  FileText,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import { Badge, Button, SectionHeading } from "../../../components/ui";
import useEventRequest from "../../../hooks/useEventRequest";
import useDeleteEventRequest from "../../../hooks/useDeleteEventRequest";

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

const statusLabels = {
  new: "جديد",
  contacted: "تم التواصل",
  confirmed: "مؤكد",
  done: "مكتمل",
  cancelled: "ملغي",
};

const statusVariants = {
  new: "warning",
  contacted: "info",
  confirmed: "success",
  done: "success",
  cancelled: "neutral",
};

const typeLabels = {
  event: "تنظيم فعالية",
  b2b: "اشتراك B2B",
};

function formatDate(date) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("ar-SY", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(parsedDate);
}

function EventRequestDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const { data, isLoading, isError, error, refetch } = useEventRequest(id);

  const deleteMutation = useDeleteEventRequest();

  const request = data?.eventRequest ?? data?.request ?? data;

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Failed to delete event request:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-3xl bg-surface px-6 py-20 text-center text-sm text-text-muted">
        جارٍ تحميل تفاصيل الطلب...
      </div>
    );
  }

  if (isError || !request) {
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
            onClick={() => navigate("/dashboard")}
          >
            العودة للوحة التحكم
          </Button>

          <Button type="button" onClick={() => refetch()}>
            إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  const isB2B = request.requestType === "b2b";

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="العودة"
              className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-neutral transition hover:bg-admin"
            >
              <ArrowRight size={20} />
            </button>

            <SectionHeading
              title="تفاصيل طلب الشركة / الفعالية"
              description={`رقم الطلب: ${request.id}`}
              size="lg"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/dashboard")}
          >
            العودة للطلبات
          </Button>
        </div>

        {/* Status */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-neutral bg-surface p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={statusVariants[request.status] ?? "neutral"}
              size="lg"
            >
              {request.statusLabel ||
                statusLabels[request.status] ||
                request.status}
            </Badge>

            <Badge variant={isB2B ? "info" : "warning"} size="lg">
              {typeLabels[request.requestType] || request.requestType}
            </Badge>
          </div>

          <span className="text-xs text-text-muted">
            تاريخ الإنشاء: {formatDate(request.createdAt)}
          </span>
        </section>

        {/* Applicant */}
        <InfoCard icon={UserRound} title="بيانات مقدم الطلب">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="الاسم" value={request.name} />
            <InfoRow label="رقم الهاتف" value={request.phone} />
            <InfoRow label="البريد الإلكتروني" value={request.email} />
          </div>
        </InfoCard>

        {/* Organization */}
        <InfoCard icon={Building2} title="بيانات الجهة">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="اسم الجهة / الشركة" value={request.organization} />
            <InfoRow
              label="نوع الطلب"
              value={typeLabels[request.requestType]}
            />
            <InfoRow label="الموقع الإلكتروني" value={request.website} />
          </div>
        </InfoCard>

        {/* Event Information */}
        <InfoCard icon={CalendarDays} title="معلومات الفعالية">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="المحافظة" value={request.governorate} />
            <InfoRow
              label="العدد التقريبي للحضور"
              value={
                request.estimatedPeople ? `${request.estimatedPeople} شخص` : "—"
              }
            />
            <InfoRow
              label="التاريخ المطلوب"
              value={formatDate(request.requestedDate)}
            />
          </div>
        </InfoCard>

        {/* Details */}
        <InfoCard icon={FileText} title="تفاصيل الطلب">
          <p className="whitespace-pre-wrap text-sm leading-8 text-text-primary">
            {request.details || "لا توجد تفاصيل إضافية."}
          </p>
        </InfoCard>

        {/* Admin Notes */}
        {request.adminNotes && (
          <InfoCard icon={FileText} title="ملاحظات الأدمن">
            <p className="whitespace-pre-wrap text-sm leading-8 text-text-primary">
              {request.adminNotes}
            </p>
          </InfoCard>
        )}

        {/* Timestamps */}
        <InfoCard icon={CalendarDays} title="التواريخ">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InfoRow
              label="تاريخ إنشاء الطلب"
              value={formatDate(request.createdAt)}
            />
            <InfoRow label="آخر تحديث" value={formatDate(request.updatedAt)} />
          </div>
        </InfoCard>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-border-neutral bg-surface p-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/dashboard")}
          >
            إغلاق
          </Button>

          <Button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            disabled={deleteMutation.isPending}
            className="!bg-red-600 hover:!bg-red-700"
          >
            {deleteMutation.isPending ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            حذف الطلب
          </Button>
        </div>

        {deleteMutation.isError && (
          <p className="text-sm text-red-600">
            {deleteMutation.error?.response?.data?.message ||
              "حدث خطأ أثناء حذف الطلب. حاول مرة أخرى."}
          </p>
        )}
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-event-title"
            className="w-full max-w-md rounded-2xl border border-border-neutral bg-surface p-6 shadow-xl"
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3
              id="delete-event-title"
              className="mb-2 text-lg font-bold text-text-primary"
            >
              تأكيد حذف الطلب
            </h3>

            <p className="mb-6 text-sm leading-7 text-text-muted">
              هل أنت متأكد من حذف هذا الطلب؟ لا يمكن التراجع عن هذه العملية.
            </p>

            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={deleteMutation.isPending}
                onClick={() => setShowDeleteConfirm(false)}
              >
                إلغاء
              </Button>

              <Button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={handleDelete}
                className="!bg-red-600 hover:!bg-red-700"
              >
                {deleteMutation.isPending ? "جارٍ الحذف..." : "تأكيد الحذف"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EventRequestDetailsPage;
