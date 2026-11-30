import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../../services/users/deleteUser";

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
};