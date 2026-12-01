import axiosInstance from "./api/axiosInstance";

export const getAdminOrders = async (params) => {
  const { data } = await axiosInstance.get("/admin/orders", {
    params,
  });

  return data;
};
