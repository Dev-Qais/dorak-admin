
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAdminEventRequest } from "../services/eventRequestsService";

function useDeleteEventRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deleteAdminEventRequest(id),

    onSuccess: (_, id) => {
      queryClient.removeQueries({
        queryKey: ["admin-event-request", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["admin-event-requests"],
      });
    },
  });
}

export default useDeleteEventRequest;
