import axiosInstance from "../api/axiosInstance";

const ORDER_STATUS_LABELS = {
  Pending_Contact: "بانتظار التواصل",
  Confirmed: "مؤكد",
  Out_for_Delivery: "مع المندوب",
  Rental_Active: "إيجار نشط",
  Returned_Completed: "مكتمل - مرجع",
  Purchased_Completed: "مكتمل - مشترى",
  Cancelled: "ملغى",
};

const ORDER_KIND_LABELS = {
  rent: "إيجار",
  buy: "شراء",
  buy_after_trial: "شراء بعد تجربة",
};

const COMPLETED_ORDER_STATUSES = new Set([
  "Returned_Completed",
  "Purchased_Completed",
  "completed",
]);

export const getUserHistory = async (id) => {
  const { data } = await axiosInstance.get(`/admin/users/${id}/history`);

  const rows = (data?.rows || []).map((row) => ({
    id: row.id,
    orderNumber: row.orderNumber,
    productName: row.title,
    type: row.kind === "rent" ? "rent" : "purchase",
    kind: row.kind,
    kindLabel: ORDER_KIND_LABELS[row.kind] || row.kind,
    price: Number(row.price ?? 0),
    date: row.createdAt
      ? new Date(row.createdAt).toLocaleDateString("en-CA").replace(/-/g, "/")
      : "",
    status: COMPLETED_ORDER_STATUSES.has(row.status) ? "completed" : "pending",
    statusLabel: ORDER_STATUS_LABELS[row.status] || row.status,
  }));

  return {
    user: {
      ...data?.user,
      fullName: data?.user?.name || "",
    },
    rentedCount: data?.rentedCount ?? 0,
    purchasedCount: data?.purchasedCount ?? 0,
    history: rows,
  };
};