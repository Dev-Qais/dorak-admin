import axiosInstance from "../api/axiosInstance";

const GOVERNORATE_TO_API = {
  حلب: "Aleppo",
  دمشق: "Damascus",
  اللاذقية: "Latakia",
  حمص: "Homs",
};

export const getAdminUsers = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 10,
  };

  if (params.governorate && params.governorate !== "all") {
    queryParams.governorate =
      GOVERNORATE_TO_API[params.governorate] || params.governorate;
  }

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  const { data } = await axiosInstance.get("/admin/users", {
    params: queryParams,
  });

  // توحيد حقل name القادم من الباك إند مع fullName المستخدم في UsersTable
  const items = (data?.items || []).map((user) => ({
    ...user,
    fullName: user.fullName || user.name,
  }));

  return {
    items,
    total: data?.total ?? 0,
    page: data?.page ?? queryParams.page,
    limit: data?.limit ?? queryParams.limit,
    totalPages: data?.totalPages ?? 1,
  };
};