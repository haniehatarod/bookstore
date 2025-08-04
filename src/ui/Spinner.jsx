import styled, { keyframes } from "styled-components";
import { ImSpinner } from "react-icons/im";

const rotate = keyframes`
  to {
    transform: rotate(1turn)
  }
`;

const Spinner = styled(ImSpinner )`
  width: 2.4rem;
  height: 2.4rem;
  color:var(--color-sky-700);
  animation: ${rotate} 1.5s infinite linear;
`;

export default Spinner;
