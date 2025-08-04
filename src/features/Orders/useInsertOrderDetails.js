import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertOrderDetails as insertOrderDetailsApi } from "../../services/OrdersApi";
import { toast } from "sonner";

export default function useInsertOrderDetails(orderDetails) {
  const queryClient = useQueryClient();
  const { mutate: insertOrderDetails, isPending: insertOrderDetailsLoading } =
    useMutation({
      mutationKey: ["orderItem", orderDetails],
      mutationFn: (orderDetails) => insertOrderDetailsApi(orderDetails),
      onSuccess: (data) => {
        queryClient.invalidateQueries({
          queryKey: ["orderItem", data],
        });
        toast.success("orderItem successfully registered");
      },
      onError: (err) => toast.error(err.message),
    });
  return {
    insertOrderDetails,
    insertOrderDetailsLoading,
  };
}
