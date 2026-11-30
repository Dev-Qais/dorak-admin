import { useQuery } from "@tanstack/react-query";
import { getAdminProducts, getCategories } from "../../services/products/productsService";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};

export const useProducts = (filters) => {
  return useQuery({
    queryKey: ["admin-products", filters],
    queryFn: () => getAdminProducts(filters),
  });
};