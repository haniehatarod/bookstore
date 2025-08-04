import useGetOrderDetails from "./useGetOrderDetails";
import { Link, useParams } from "react-router-dom";
import Loader from "../../ui/Loader";
import OrderDetailItem from "./OrderDetailItem";
import styled from "styled-components";
const StyledLink = styled(Link)`
  text-decoration: underline;
  color: var(--color-slate-700);
`;
export default function OrderDetailList() {
  const { orderId } = useParams();
  const { orderDetails, isLoading } = useGetOrderDetails(orderId);
  if (isLoading) return <Loader />;
  return (
    <>
      <div style={{ display: "inline-block" }}>
        <StyledLink to={-1}>&larr; Back</StyledLink>
      </div>
      {orderDetails.map((order) => (
        <OrderDetailItem order={order} key={order.id} />
      ))}
    </>
  );
}
