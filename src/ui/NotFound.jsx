import styled from "styled-components";
import Heading from "../ui/Heading";
import { HiOutlineExclamationCircle } from "react-icons/hi2";
import Button from "./Button";
import { Link } from "react-router-dom";
const StyledNotFound = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2rem;
`;
export default function NotFound() {
  return (
    <StyledNotFound>
      <Heading as="h1"> Not Found</Heading>
      <span>
        <HiOutlineExclamationCircle size={56} color="red" />
      </span>
      <Button as={Link} to='/'>&larr; Back </Button>
    </StyledNotFound>
  );
}
