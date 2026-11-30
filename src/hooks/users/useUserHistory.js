import { useQuery } from "@tanstack/react-query";
import { getUserHistory } from "../../services/users/getUserHistory";

export const useUserHistory = (userId) => {
  return useQuery({
    queryKey: ["admin-user-history", userId],
    queryFn: () => getUserHistory(userId),
    enabled: Boolean(userId),
  });
};