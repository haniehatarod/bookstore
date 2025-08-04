import useManagerCar from "../../hooks/useManagerCart";
import styled from "styled-components";
import { HiMiniMinusSmall, HiPlus, HiXMark } from "react-icons/hi2";
import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
const StyledCartItem = styled.div`
  display: flex;
  padding: 0.5rem;
  background-color: var(--color-slate-100);
   @media (max-width:768px) {
    flex-direction: column;
  }
`;
const Item = styled.div`
  display: flex;
  justify-content: center;
  padding: 2rem;
  gap: 2rem;
   @media (max-width:1024px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;
const CloseBtn = styled.div`
  display: flex;
  justify-content: end;
  button {
    background-color: inherit;
    border: none;
    transition: all 0.2s ease-in-out;
    &:hover {
      transform: scale(1.1);
    }
  }
`;
const Image = styled.div`
  width: 15rem;
  height: 15rem;
  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-md);
  }
`;
const Details = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }
`;
const TextContent = styled.div`
  text-overflow: ellipsis;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 1.3rem;
  h3 {
    font-size: 1.5rem;
  }
`;
const PriceContent = styled.div``;
const Buttons = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
`;
export default function CartItem({ book }) {
  console.log(book);
  const { title, author, image, regularPrice, quantity, totalPrice } = book;
  const { handleRemoveFromCart, handleAddToCart, handleRemoveOneRow } =
    useManagerCar(book);
  return (
    <StyledCartItem>
      <CloseBtn>
        <button onClick={handleRemoveOneRow}>
          <HiXMark size={24} />
        </button>
      </CloseBtn>
      <Item>
        <Image>
          <img src={image} alt="" />
        </Image>
        <Details>
          <TextContent>
            <h3>{title}</h3>
            <p>{author}</p>
          </TextContent>
          <PriceContent>
            <p>Price: {formatCurrency(regularPrice)}</p>
            <p>Total: {formatCurrency(totalPrice)}</p>
          </PriceContent>
          <Buttons>
            <Button onClick={handleAddToCart}>
              <HiPlus />
            </Button>
            <span>{quantity}</span>
            <Button onClick={handleRemoveFromCart}>
              <HiMiniMinusSmall />
            </Button>
          </Buttons>
        </Details>
      </Item>
    </StyledCartItem>
  );
}
