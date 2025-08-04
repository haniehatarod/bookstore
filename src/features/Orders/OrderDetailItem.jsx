import { Table, TableHead, TableBody } from "../../ui/StyledTable";
import { formatCurrency } from "../../utils/helpers";
import styled from "styled-components";

const Overlay = styled.div`
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

const StyledItems = styled.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  max-width: 900px;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export default function OrderDetailItem({ order }) {
  const { title, image, totalPrice, quantity, regularPrice } = order;
  const addressLocal = JSON.parse(localStorage.getItem("address"));
  const { fullname, address, postalCode } = addressLocal;
  return (
    <>
      <Overlay>
        <StyledItems>
          <Table>
            <TableHead>
              <tr>
                <th>Book</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Sent to</th>
              </tr>
            </TableHead>
            <TableBody>
              <tr>
                <td data-label="Book">
                  <img
                    src={image}
                    alt={title}
                    style={{ width: "5rem", borderRadius: "0.5rem" }}
                  />
                </td>
                <td data-label="Title">{title}</td>
                <td data-label="Price">{formatCurrency(regularPrice)}</td>
                <td data-label="Quantity">{quantity}</td>
                <td data-label="Total">{formatCurrency(totalPrice)}</td>
                <td data-label="Sent to">
                  {address}
                  {" ,"}
                  {postalCode}
                  {", "}
                  {fullname}
                </td>
              </tr>
            </TableBody>
          </Table>
        </StyledItems>
      </Overlay>
    </>
  );
}
