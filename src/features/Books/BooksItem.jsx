import styled from "styled-components";
import Button from "../../ui/Button";
import { HiOutlineShoppingBag, HiStar } from "react-icons/hi2";
import { Link } from "react-router-dom";
import useManagerCart from "../../hooks/useManagerCart";
import { toast } from "sonner";
import { formatCurrency } from "../../utils/helpers";
const StyledItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  aspect-ratio: 1/1;
  min-width: 0;
  font-size: 1.3rem;
  background-color: var(--color-slate-100);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
`;
const ImageBox = styled.div`
  flex: 1;
  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    object-position: center;
  }
  @media (max-width: 768px) {
    img {
      height: 150px;
    }
  }
`;
const TextContent = styled.div`
  flex: 1;

  p {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
const Content = styled.div`
  display: flex;
  justify-content: space-between;
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;
const Title = styled.h4`
  font-size: 1.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  &:hover {
    text-decoration: underline;
  }
`;
const Buttons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export default function BooksItem({ book }) {
  const { handleAddToCart } = useManagerCart(book);
  function CartUpdate() {
    handleAddToCart();
    toast.success(`Updated Cart`);
  }
  return (
    <StyledItems>
      <ImageBox>
        <img src={book.image} alt={book.title} />
      </ImageBox>
      <TextContent>
        <Title as={Link} to={`/books/${book.id}`}>
          {book.title}
        </Title>
        <Content>
          <p>{book.author}</p>
          <Rating>
            <span>{book.rating}</span>
            <HiStar fill="orange" />
          </Rating>
        </Content>
      </TextContent>
      <Buttons>
        <p>{formatCurrency(book.regularPrice)}</p>
        <Button $variation="glass" onClick={CartUpdate}>
          <HiOutlineShoppingBag color={`var(--color-sky-700)`} size={20} />
        </Button>
      </Buttons>
    </StyledItems>
  );
}
