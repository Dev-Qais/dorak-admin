import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck, LoaderCircle, ChevronDown } from "lucide-react";

import useUnreadCount from "../../hooks/notifications/useUnreadCount";
import useNotifications from "../../hooks/notifications/useNotifications";
import useMarkAsRead from "../../hooks/notifications/useMarkAsRead";
import useMarkAllAsRead from "../../hooks/notifications/useMarkAllAsRead";

function Notifications() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [limit, setLimit] = useState(5);

  const notificationsRef = useRef(null);

  const { data: unreadData } = useUnreadCount();

  const {
    data: notificationsData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useNotifications({ page: 1, limit }, isOpen);

  const markAsReadMutation = useMarkAsRead();
  const markAllAsReadMutation = useMarkAllAsRead();

  const unreadCount = unreadData?.count ?? 0;
  const notifications = notificationsData?.items ?? [];

  const total = notificationsData?.total ?? 0;
  const hasMore = notifications.length < total;

  // منع تمرير الصفحة الخلفية أثناء فتح القائمة
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // إغلاق القائمة عند الضغط خارجها أو زر Escape
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNotificationClick = (notification) => {
    const data = notification.data || {};

    // تحديد الطلب المرتبط بالإشعار
    const orderId = data.orderIds?.[0] || data.orderId;

    // تحديد طلب الفعالية إن وجد
    const eventRequestId = data.eventRequestId || data.requestId;

    // تعليم الإشعار كمقروء
    if (!notification.readAt) {
      markAsReadMutation.mutate(notification.id);
    }

    // الانتقال إلى تفاصيل طلب الفعالية
    if (eventRequestId) {
      navigate(`/event-requests/${eventRequestId}`);
      setIsOpen(false);
      return;
    }

    // الانتقال إلى تفاصيل الطلب
    if (orderId) {
      navigate(`/orders/${orderId}`);
      setIsOpen(false);
      return;
    }

    console.warn("Notification has no navigation ID:", notification);
  };

  function handleMarkAllAsRead() {
    markAllAsReadMutation.mutate();
  }

  function handleShowMore() {
    if (!hasMore || isFetching) return;

    setLimit((current) => current + 5);
  }

  function formatDate(date) {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("ar-SY", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(parsedDate);
  }

  return (
    <div ref={notificationsRef} className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={`الإشعارات، ${unreadCount} غير مقروء`}
        aria-expanded={isOpen}
        className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-neutral bg-surface transition-all duration-200 hover:border-brand-primary hover:bg-brand-primary-soft hover:text-brand-primary"
      >
        <Bell size={20} />

        {unreadCount > 0 && (
          <span className="absolute -left-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-surface bg-brand-primary px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          dir="rtl"
          className="absolute left-0 top-full z-[80] mt-3 w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-border-neutral bg-surface shadow-xl shadow-text-primary/10"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-neutral px-4 py-4">
            <div>
              <h3 className="font-bold text-text-primary">الإشعارات</h3>

              <p className="mt-1 text-xs text-text-muted">
                لديك {unreadCount} إشعارات غير مقروءة
              </p>
            </div>

            <button
              type="button"
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0 || markAllAsReadMutation.isPending}
              className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold text-brand-primary transition-colors duration-200 hover:bg-brand-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              {markAllAsReadMutation.isPending ? (
                <LoaderCircle size={14} className="animate-spin" />
              ) : (
                <CheckCheck size={14} />
              )}
              قراءة الكل
            </button>
          </div>

          {/* Notifications List */}
          <div className="max-h-[380px] overflow-y-auto overscroll-contain">
            {isLoading ? (
              <div className="flex items-center justify-center gap-2 px-4 py-10 text-sm text-text-muted">
                <LoaderCircle size={17} className="animate-spin" />
                جارٍ تحميل الإشعارات...
              </div>
            ) : isError ? (
              <div className="px-4 py-10 text-center">
                <p className="text-sm text-red-500">تعذر تحميل الإشعارات.</p>

                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-3 rounded-lg px-3 py-2 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-primary-soft"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <Bell size={30} className="mb-3 text-text-muted/40" />

                <p className="font-bold text-text-primary">
                  لا توجد إشعارات حالياً
                </p>

                <p className="mt-1 text-xs text-text-muted">
                  ستظهر الإشعارات الجديدة هنا.
                </p>
              </div>
            ) : (
              notifications.map((notification) => {
                const isUnread = notification.readAt === null;

                return (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => handleNotificationClick(notification)}
                    className={`flex w-full items-start gap-3 border-b border-border-neutral px-4 py-4 text-right transition-colors duration-200 hover:bg-brand-primary-soft ${
                      isUnread ? "bg-admin/60" : "bg-surface"
                    }`}
                  >
                    <span
                      className={`mt-1.5 size-2 shrink-0 rounded-full ${
                        isUnread ? "bg-brand-primary" : "bg-transparent"
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-text-primary">
                        {notification.title}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-text-muted">
                        {notification.body}
                      </p>

                      <p className="mt-2 text-[10px] text-text-muted">
                        {formatDate(notification.createdAt)}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Show More */}
          {hasMore && !isLoading && !isError && (
            <div className="border-t border-border-neutral p-3">
              <button
                type="button"
                onClick={handleShowMore}
                disabled={isFetching}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-admin px-4 py-3 text-sm font-bold text-text-primary transition-all duration-200 hover:bg-brand-primary hover:text-white disabled:cursor-wait disabled:opacity-60"
              >
                {isFetching ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    جارٍ تحميل المزيد...
                  </>
                ) : (
                  <>
                    عرض المزيد من الإشعارات
                    <ChevronDown size={16} />
                  </>
                )}
              </button>
            </div>
          )}

          {!hasMore && notifications.length > 0 && (
            <div className="border-t border-border-neutral px-4 py-3 text-center text-xs text-text-muted">
              وصلت إلى جميع الإشعارات
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Notifications;
