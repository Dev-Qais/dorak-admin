import axiosInstance from "../api/axiosInstance";
import { mapProductToApi } from "./productsService";

export const updateProduct = async ({ id, payload }) => {
  const body = mapProductToApi(payload);
  const { data } = await axiosInstance.patch(`/admin/products/${id}`, body);
  return data;
};