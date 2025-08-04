import styled, { css } from "styled-components";
const sizes = {
  small: css`
    font-size: 1.4rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border-radius: var(--border-radius-tiny);
  `,
  medium: css`
    font-size: 1.5rem;
    font-weight: 500;
    padding: 1rem;
    border-radius: var(--border-radius-sm);
  `,
  large: css`
    font-size: 1.5rem;
    font-weight: 500;
    padding: 1rem 1.2rem;
    border-radius: var(--border-radius-md);
  `,
};
const variations = {
  primary: css`
    color: var(--color-sky-50);
    background-color: var(--color-sky-700);
    border: 1px solid var(--color-sky-700);
    &:hover {
      background-color: var(--color-sky-800);
    }
  `,
  glass: css`
    color: var(--color-slate-700);
    background-color: inherit;
    border: 1px solid var(--color-sky-700);
    &:hover {
      background-color: var(--color-sky-100);
    }
  `,
  error: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);
    border: 1px solid var(--color-red-700);
    &:hover {
      background-color: var(--color-red-800);
      transform: scale(1.1);
    }
  `,
  cart: css`
    color: var(--color-green-100);
    background-color: var(--color-green-700);
    border: 1px solid var(--color-green-700);
    &:hover {
      background-color: var(--color-green-800);
    }
  `,
  circle: css`
    border-radius: 50%;
    color: var(--color-slate-700);
    background-color: inherit;
    border: 1px solid var(--color-sky-700);
    &:hover {
      background-color: var(--color-sky-0);
    }
  `,
};
const StyledButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  min-width: 3rem;
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  ${({ $size }) => sizes[$size] || sizes["small"]}
  ${({ $variation }) => variations[$variation] || variations["primary"]}
`;

export default function Button({ children, ...props }) {
  return <StyledButton {...props}>{children}</StyledButton>;
}
