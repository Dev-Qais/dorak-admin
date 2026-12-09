import { useQuery } from "@tanstack/react-query";
import { getAdminEventRequests } from "../services/eventRequestsService";

function useEventRequests(params, enabled = true) {
  return useQuery({
    queryKey: ["admin-event-requests", params],
    queryFn: () => getAdminEventRequests(params),
    enabled,
  });
}

export default useEventRequests;

