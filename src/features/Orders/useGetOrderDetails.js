import { useQuery } from "@tanstack/react-query";
import { getOrderDetails } from "../../services/OrdersApi";

export default function useGetOrderDetails(orderId) {
  const { data: orderDetails, isLoading } = useQuery({
    queryKey: ["orderItem"],
    queryFn: () => getOrderDetails(orderId),
  });
  return {
    orderDetails,
    isLoading,
  };
}
