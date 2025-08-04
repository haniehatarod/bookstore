import useGetOrders from "./useGetOrders";
import Loader from "../../ui/Loader";
import OrderItem from "./OrderItem";
import emptybox from "./../../data/emty.png";
import FullPage from "../../ui/Fullpage";

export default function OrdersList() {
  const { orders, isLoading } = useGetOrders();
  if (isLoading) return <Loader />;
  return (
    <>
      {orders.map((order) => (
        <OrderItem orders={order} key={order.id} />
      ))}
      {orders.length === 0 && (
        <FullPage>
          <img src={emptybox} alt="empty box" />
        </FullPage>
      )}
    </>
  );
}
