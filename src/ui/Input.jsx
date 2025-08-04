import styled from "styled-components";

const Input = styled.input`
  padding: 0.5rem 1.5rem;
  border: 2px solid var(--color-slate-300);
  border-radius: var(--border-radius-lg);
  &::placeholder {
    font-size: 1.4rem;
    opacity: 0.3;
  }
  @media (max-width: 768px) {
    padding: 0.2rem 1rem;
    &::placeholder {
      font-size: 1.2rem;
    }
  }
`;
export default Input;
