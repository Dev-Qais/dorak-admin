import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setProduct } from "../../services/products/setProduct";

export const useSetProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
  });
};