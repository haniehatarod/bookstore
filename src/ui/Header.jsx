import {
  HiArrowRightStartOnRectangle,
  HiBars4,
  HiOutlineShoppingBag,
  HiOutlineUser,
} from "react-icons/hi2";
import styled from "styled-components";
import IconButton from "./IconButton";
import Button from "./Button";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";
import useUser from "../features/Auth/useUser";
import useLogOut from "../features/Auth/useLogOut";
import MiniSnipper from "./Spinner";

const StyledHeader = styled.header`
  display: flex;
  background-color: var(--color-slate-100);
  padding: 1rem;
  min-height: 5rem;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-md);
`;
const Wrapper = styled.div`
  position: relative;
  display: flex;
  gap: 1rem;
  padding: 1rem;
`;
const Counter = styled.div`
  position: absolute;
  right: 15%;
  background-color: var(--color-sky-600);
  border-radius: 50%;
  height: 1.5rem;
  width: 1.5rem;
  padding: 0.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  color: white;
`;
const Logo = styled.h1`
  color: var(--color-sky-700);
  margin-right: 2rem;
  font-size: 5rem;
  font-family: "Qwigley", sans-serif;
  @media (max-width: 768px) {
    font-size: 3.5rem;
  }
`;
export default function Header({ onOpen }) {
  const quantity = useSelector((state) => state.cart.cart);
  const { user, isLoading } = useUser();
  const { logout, isLoading: loguotLoading } = useLogOut();

  function handleLogout() {
    logout();
  }
  return (
    <StyledHeader>
      <IconButton onClick={onOpen} header="start">
        <HiBars4 size={24} />
      </IconButton>
      <Wrapper>
        {!user ? (
          <Button $variation="circle" $size="medium" as={Link} to="/account">
            {isLoading ? (
              <MiniSnipper />
            ) : (
              <HiOutlineUser color={`var(--color-sky-700)`} size={20} />
            )}
          </Button>
        ) : (
          <Button onClick={handleLogout} $variation="circle" $size="medium">
            {loguotLoading ? (
              <MiniSnipper />
            ) : (
              <HiArrowRightStartOnRectangle
                color={`var(--color-sky-700)`}
                size={20}
              />
            )}
          </Button>
        )}
        <Button $variation="circle" $size="medium" as={Link} to="/cart">
          <HiOutlineShoppingBag color={`var(--color-sky-700)`} size={20} />
          <Counter>{quantity.length}</Counter>
        </Button>
      </Wrapper>
      <Logo>BookStore</Logo>
    </StyledHeader>
  );
}
