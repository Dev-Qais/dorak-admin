import axiosInstance from "../api/axiosInstance";

export const deleteProduct = async (id) => {
  await axiosInstance.delete(`/admin/products/${id}`);
};