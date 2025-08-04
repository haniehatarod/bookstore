import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertOrders } from "../../services/OrdersApi";
import { toast } from "sonner";

export default function useInsertOrders(orders) {
  const queryClient = useQueryClient();
  const { mutate: insertOrder, isPending: insertOrderLoading } = useMutation({
    mutationKey: ["orders", orders],
    mutationFn: (orders) => insertOrders(orders),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["orders", data],
      });
      toast.success("orders successfully registered");
    },
    onError: (err) => toast.error(err.message),
  });
  return {
    insertOrder,
    insertOrderLoading,
  };
}
