import styled from "styled-components";

const StyledIconButton = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: ${({ $content }) => $content};
    padding: 2px;
  }
`;
const Button = styled.button`
  background-color: inherit;
  color: var(--color-sky-800);
  border: none;
`;
export default function IconButton({ children, onClick, content }) {
  return (
    <StyledIconButton $content={content}>
      <Button onClick={onClick}>{children}</Button>
    </StyledIconButton>
  );
}
