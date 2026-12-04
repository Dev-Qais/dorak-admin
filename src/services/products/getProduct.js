import axiosInstance from "../api/axiosInstance";
import { mapProductFromApi } from "./productsService";

export const getProduct = async (id) => {
  const { data } = await axiosInstance.get(`/admin/products/${id}`);
  const responseData = data?.data ?? data;
  const product =
    responseData?.product ?? responseData?.item ?? responseData;

  return mapProductFromApi(product);
};