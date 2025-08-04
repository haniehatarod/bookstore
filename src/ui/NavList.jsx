import { NavLink } from "react-router-dom";
import MainNav from "./MainNav";
import styled from "styled-components";
import {
  HiOutlineBookOpen,
  HiOutlineCalendar,
  HiOutlinePhone,
} from "react-icons/hi2";
const Item = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: start;
    gap: 1rem;
    color: var(--color-slate-500);
    font-size: 1.6rem;
    font-weight: 600;
    padding: 2rem 1rem;
    transition: all 0.3s;
  }


  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-sky-700);
    background-color: var(--color-slate-100);
    border-radius: var(--border-radius-sm);
    text-decoration: underline;
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-slate-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-sky-700);
  }
`;

export default function NavList({ onClose }) {
  return (
    <div>
      <MainNav>
        <Item as={NavLink} to="/" onClick={onClose}>
          <HiOutlineBookOpen size={20} />
          <span>All Books</span>
        </Item>
        <Item as={NavLink} to="/orders" onClick={onClose}>
          <HiOutlineCalendar size={20} />
          <span> Orders</span>
        </Item>
        <Item as={NavLink} to="/contact" onClick={onClose}>
          <HiOutlinePhone size={20} />
          <span>Contact Us</span>
        </Item>
      </MainNav>
    </div>
  );
}
