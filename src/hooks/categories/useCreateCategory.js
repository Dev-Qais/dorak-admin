import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCategory } from "../../services/categories/categoriesService";

const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });
    },
  });
};

export default useCreateCategory;
