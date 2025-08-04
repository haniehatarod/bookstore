import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../../services/OrdersApi";

export default function useGetOrders() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });
  return {
    orders,
    isLoading,
  };
}
