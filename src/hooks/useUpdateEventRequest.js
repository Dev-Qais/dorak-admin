
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAdminEventRequest } from "../services/eventRequestsService";

function useUpdateEventRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) =>
      updateAdminEventRequest(id, payload),

    onSuccess: (updatedRequest, variables) => {
      queryClient.setQueryData(
        ["admin-event-request", variables.id],
        updatedRequest
      );

      queryClient.invalidateQueries({
        queryKey: ["admin-event-requests"],
      });
    },
  });
}

export default useUpdateEventRequest;
