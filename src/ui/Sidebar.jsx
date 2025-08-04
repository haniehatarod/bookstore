import styled from "styled-components";

import Heading from "./Heading";
import Input from "./Input";
import InputBox from "./InputBox";
import Form from "./Form";
import Button from "./Button";
import { useFilter } from "../store/FilterContext";
import NavList from "./NavList";
import { HiXMark } from "react-icons/hi2";
import IconButton from "./IconButton";
const StyledAside = styled.aside`
  background-color: var(--color-slate-50);
  grid-row: 1/-1;
  height: 100%;
  padding:2rem;
  overflow-y: scroll;
  overflow-x: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
  z-index: 100;
  width: 30rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-right: 1px solid var(--color-slate-200);
  @media (max-width: 768px) {
    padding:1rem;
    position: fixed;
    width: 25rem;
    left: ${({ $open }) => ($open ? "0" : "-100%")};
    transition: all 0.3s ease-in-out;
  }
`;
const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 1rem;
  h2 {
    color: var(--color-slate-500);
  }
  &:not(:last-child) {
    border-bottom: 1px solid var(--color-slate-300);
  }
  padding: 1rem;
`;

export default function Sidebar({ open, onClose }) {
  const { getFilter } = useFilter();
  function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);

    const data = {
      genre: fd.getAll("genre") || "",
      rating: fd.get("rating") || "",
      discount: fd.getAll("discount") || "",
    };
    getFilter(data);
  }
  return (
    <StyledAside $open={open}>
      <IconButton onClick={onClose} content="end">
        <HiXMark size={24} />
      </IconButton>
      <NavList onClose={onClose}/>
      <Form onSubmit={handleSubmit}>
        <div>
          <Button type="submit" $variation="glass">
            Apply Filter
          </Button>
        </div>
        <InputWrapper>
          <Heading as="h2">Filter By Genre</Heading>
          <InputBox label="All" col="filter">
            <Input type="checkbox" name="genre" value="All" />
          </InputBox>
          <InputBox label="Classic" col="filter">
            <Input type="checkbox" name="genre" value="Classic" />
          </InputBox>
          <InputBox label="Horror" col="filter">
            <Input type="checkbox" name="genre" value="Horror" />
          </InputBox>
          <InputBox label="Mystery" col="filter">
            <Input type="checkbox" name="genre" value="Mystery" />
          </InputBox>
          <InputBox label="Romance" col="filter">
            <Input type="checkbox" name="genre" value="Romance" />
          </InputBox>
        </InputWrapper>
        <InputWrapper>
          <Heading as="h2">Filter By Rating</Heading>
          <InputBox label="Rated 4 Stars & Up" col="filter">
            <Input type="checkbox" name="rating" value="4 to up" />
          </InputBox>
        </InputWrapper>
        <InputWrapper>
          <Heading as="h2">Filter By Discount</Heading>
          <InputBox label="with Discount" col="filter">
            <Input type="checkbox" name="discount" value="Discount" />
          </InputBox>
        </InputWrapper>
      </Form>
    </StyledAside>
  );
}
