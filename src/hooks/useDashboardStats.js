import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "../services/dashboardService";

function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
  });
}

export default useDashboardStats;
