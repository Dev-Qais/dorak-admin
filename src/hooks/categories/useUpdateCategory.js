
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCategory } from "../../services/categories/categoriesService";

const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });
    },
  });
};

export default useUpdateCategory;
