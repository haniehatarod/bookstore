import useBookDetail from "./useBookDetail";
import Loader from "../../ui/Loader";
import styled from "styled-components";
import Button from "../../ui/Button";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/helpers";
import useManagerCart from "../../hooks/useManagerCart";
import Heading from "../../ui/Heading";
const Image = styled.div`
  width: 40rem;
  height: 40rem;
  background-color: var(--color-sky-600);
  border-radius: 25% 50% 25% 50%;
  @media (max-width: 768px) {
    width: 20rem;
    height: 20rem;
  }
`;
const Cover = styled.div`
  transform: translateX(5rem);
  width: 30rem;
  height: 20rem;
  background-color: grren;
  img {
    width: 40rem;
    height: 40rem;
    border-radius: var(--border-radius-sm);
    box-shadow: var(--shadow-md);
  }
  @media (max-width: 768px) {
    width: 15rem;
    height: 17rem;
    img {
      width: 20rem;
      height: 20rem;
      transform: translateX(-2.5rem);
    }
  }
`;
const StyledDetail = styled.div`
  margin-top: 10rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
  padding: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 1rem;
  }
`;
const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const PriceContent = styled.div`
  display: flex;
  justify-content: space-between;
`;
const StyledLink = styled(Link)`
  text-decoration: underline;
  color: var(--color-slate-700);
`;
export default function BookDetailList() {
  const { data: book, isLoading } = useBookDetail();
  const { handleAddToCart } = useManagerCart(book);
  if (isLoading) return <Loader />;

  return (
    <>
      <div style={{ display: "inline-block" }}>
        <StyledLink to={-1}>&larr; Back</StyledLink>
      </div>{" "}
      <StyledDetail>
        <Image>
          <Cover>
            <img src={book.image} alt="" />
          </Cover>{" "}
        </Image>
        <Content>
          <TextContent>
            <Heading as="h1">{book.title}</Heading>
            <div>
              <p>{book.genre}</p>
              <p>{book.rating}</p>
            </div>
            <h4>{book.author}</h4>
            <p>{book.description}</p>
          </TextContent>

          <PriceContent>
            <p>{formatCurrency(book.regularPrice)}</p>
            <Button onClick={() => handleAddToCart()}>Add to cart</Button>
          </PriceContent>
        </Content>
      </StyledDetail>
    </>
  );
}
