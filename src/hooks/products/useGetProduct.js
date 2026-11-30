import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../../services/products/getProduct";

export const useGetProduct = (id) => {
  return useQuery({
    queryKey: ["admin-product", id],
    queryFn: () => getProduct(id),
    enabled: Boolean(id),
  });
};