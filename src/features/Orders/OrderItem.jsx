import { Table, TableHead } from "../../ui/StyledTable";
import { Link } from "react-router-dom";
import { formatCurrency, formatDate } from "../../utils/helpers";
import styled from "styled-components";

const StyledLink = styled(Link)`
  color: var(--color-sky-700);
`;

export default function OrderItem({ orders }) {
  const data = new Date(orders.created_at);

  return (
    <Table>
      <TableHead>
        <tr>
          <th>Date</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Status</th>
          <th>Payment Status</th>
          <th>More</th>
        </tr>
      </TableHead>
      <tbody>
        <tr>
          <td data-label="Date">{formatDate(data)}</td>
          <td data-label="Quantity">{orders.numItems}</td>
          <td data-label="Price">{formatCurrency(orders.totalPrice)}</td>
          <td data-label="Status">{orders.status}</td>
          <td data-label="Payment">{orders.paymentStatus}</td>
          <td data-label="More">
            <StyledLink to={`/orders/${orders.id}`}>See Details</StyledLink>
          </td>
        </tr>
      </tbody>
    </Table>
  );
}
