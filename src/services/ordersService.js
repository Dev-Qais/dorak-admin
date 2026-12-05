import axiosInstance from "./api/axiosInstance";

// تنظيف معاملات الفلترة: نتجاهل القيم الفارغة وقيمة "all" العامة
function buildOrdersParams(params = {}) {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 5,
  };

  ["status", "governorate", "kind"].forEach((key) => {
    const value = params[key];
    if (value && value !== "all") {
      queryParams[key] = value;
    }
  });

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  if (params.from) queryParams.from = params.from;
  if (params.to) queryParams.to = params.to;

  return queryParams;
}

export const getAdminOrders = async (params) => {
  const { data } = await axiosInstance.get("/admin/orders", {
    params: buildOrdersParams(params),
  });

  return {
    items: data?.items ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? params?.page ?? 1,
    limit: data?.limit ?? params?.limit ?? 5,
    totalPages: data?.totalPages ?? 1,
  };
};

// GET /admin/orders/{id} — تفاصيل طلب واحد
export const getAdminOrder = async (id) => {
  const { data } = await axiosInstance.get(`/admin/orders/${id}`);

  return data;
};

// PATCH /admin/orders/{id}/status — تحديث حالة الطلب
export const updateOrderStatus = async ({ id, status }) => {
  const { data } = await axiosInstance.patch(`/admin/orders/${id}/status`, {
    status,
  });

  return data;
};
