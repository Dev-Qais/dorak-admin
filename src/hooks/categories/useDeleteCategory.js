import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "../../services/categories/categoriesService";

const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });
    },
  });
};

export default useDeleteCategory;
