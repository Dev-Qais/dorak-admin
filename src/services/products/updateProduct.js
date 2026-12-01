import axiosInstance from "../api/axiosInstance";
import {
  mapProductFromApi,
  prepareProductBody,
} from "./productsService";

export const updateProduct = async ({ id, payload }) => {
  const body = await prepareProductBody(payload, true);
  const { data } = await axiosInstance.patch(`/admin/products/${id}`, body);
  return mapProductFromApi(data);
};