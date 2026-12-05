import { useQuery } from "@tanstack/react-query";
import { getAdminOrder } from "../../services/ordersService";

function useOrder(id) {
  return useQuery({
    queryKey: ["admin-order", id],
    queryFn: () => getAdminOrder(id),
    enabled: Boolean(id),
  });
}

export default useOrder;
