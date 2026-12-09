
import { useQuery } from "@tanstack/react-query";
import getUnreadCount from "../../services/notifications/getUnreadCount";

function useUnreadCount(enabled = true) {
  return useQuery({
    queryKey: ["notifications", "unread-count"],
    queryFn: getUnreadCount,
    enabled,
    refetchOnWindowFocus: true,
  });
}

export default useUnreadCount;
