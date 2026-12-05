import axiosInstance, { LONG_REQUEST_TIMEOUT } from "../api/axiosInstance";
import {
  mapProductFromApi,
  prepareProductBody,
} from "./productsService";

export const setProduct = async (payload) => {
  const body = await prepareProductBody(payload, false);
  const { data } = await axiosInstance.post("/admin/products", body, {
    timeout: LONG_REQUEST_TIMEOUT,
  });
  return mapProductFromApi(data);
};