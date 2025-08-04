import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import styled from "styled-components";
import Checkout from "./Checkout";
import empty from "./../../data/emty.png";
import FullPage from "../../ui/Fullpage";
const StyledCartList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  height: 100vh;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(2, 1fr);
  }
`;
const StyledLeftSide = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: center;
`;
const StyledRightSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  overflow-y: auto;
  max-height: 100vh;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;
export default function CartList() {
  const books = useSelector((state) => state.cart.cart);
  const totalPrice = books.reduce((acc, book) => acc + book.totalPrice, 0);
  if (books.length === 0)
    return (
      <FullPage>
        <img src={empty} />
      </FullPage>
    );
  return (
    <StyledCartList>
      <StyledRightSide>
        {books.map((book, i) => (
          <CartItem book={book} key={book.id + i} />
        ))}
      </StyledRightSide>
      <StyledLeftSide>
        <div>
          <Checkout totalPrice={totalPrice} length={books.length} />
        </div>
      </StyledLeftSide>
    </StyledCartList>
  );
}
