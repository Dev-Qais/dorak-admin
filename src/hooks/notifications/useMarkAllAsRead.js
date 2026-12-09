
import { useMutation, useQueryClient } from "@tanstack/react-query";
import markAllAsRead from "../../services/notifications/markAllAsRead";

function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
}

export default useMarkAllAsRead;
