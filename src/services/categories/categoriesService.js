import axiosInstance from "../api/axiosInstance";

// جلب التصنيفات مع البحث والترقيم
export const getAdminCategories = async (params = {}) => {
  const { data } = await axiosInstance.get("/admin/categories", {
    params: {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      ...(params.q?.trim() ? { q: params.q.trim() } : {}),
    },
  });

  return data;
};

// إضافة تصنيف
export const createCategory = async (payload) => {
  const { data } = await axiosInstance.post("/admin/categories", payload);
  return data;
};

// تعديل تصنيف
export const updateCategory = async ({ id, ...payload }) => {
  const { data } = await axiosInstance.patch(
    `/admin/categories/${id}`,
    payload,
  );

  return data;
};

// حذف تصنيف
export const deleteCategory = async (id) => {
  await axiosInstance.delete(`/admin/categories/${id}`);
};
