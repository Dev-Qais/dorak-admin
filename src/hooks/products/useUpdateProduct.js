// src/hooks/products/useUpdateProduct.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProduct } from "../../services/products/updateProduct";

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["admin-product", variables.id] });
    },
  });
};