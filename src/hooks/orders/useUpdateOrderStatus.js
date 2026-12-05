import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderStatus } from "../../services/ordersService";

function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: (_data, variables) => {
      // تحديث قائمة الطلبات، تفاصيل الطلب، وإحصائيات لوحة المعلومات
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["admin-order", variables?.id] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export default useUpdateOrderStatus;
