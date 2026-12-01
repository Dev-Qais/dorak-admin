import axiosInstance from "../api/axiosInstance";
import { mapProductFromApi } from "./productsService";

export const getProduct = async (id) => {
  const { data } = await axiosInstance.get(`/admin/products/${id}`);
  return mapProductFromApi(data);
};