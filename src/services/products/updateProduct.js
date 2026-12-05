import axiosInstance, { LONG_REQUEST_TIMEOUT } from "../api/axiosInstance";
import {
  mapProductFromApi,
  prepareProductBody,
} from "./productsService";

export const updateProduct = async ({ id, payload }) => {
  const body = await prepareProductBody(payload, true);
  const { data } = await axiosInstance.patch(`/admin/products/${id}`, body, {
    timeout: LONG_REQUEST_TIMEOUT,
  });
  return mapProductFromApi(data);
};