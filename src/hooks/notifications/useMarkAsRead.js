
import { useMutation, useQueryClient } from "@tanstack/react-query";
import markAsRead from "../../services/notifications/markAsRead";

function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
}

export default useMarkAsRead;
