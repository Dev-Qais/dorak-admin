import { useQuery } from "@tanstack/react-query";
import { getAdminOrders } from "../../services/ordersService";

function useOrders(params, enabled = true) {
  return useQuery({
    queryKey: ["admin-orders", params],
    queryFn: () => getAdminOrders(params),
    enabled,
  });
}

export default useOrders;
