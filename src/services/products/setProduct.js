import axiosInstance from "../api/axiosInstance";
import {
  mapProductFromApi,
  prepareProductBody,
} from "./productsService";

export const setProduct = async (payload) => {
  const body = await prepareProductBody(payload, false);
  const { data } = await axiosInstance.post("/admin/products", body);
  return mapProductFromApi(data);
};