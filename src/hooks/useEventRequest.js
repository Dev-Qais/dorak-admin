
import { useQuery } from "@tanstack/react-query";
import { getAdminEventRequestById } from "../services/eventRequestsService";

function useEventRequest(id, enabled = true) {
  return useQuery({
    queryKey: ["admin-event-request", id],
    queryFn: () => getAdminEventRequestById(id),
    enabled: Boolean(id) && enabled,
  });
}

export default useEventRequest;
