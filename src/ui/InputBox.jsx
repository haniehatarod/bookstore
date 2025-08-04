import styled from "styled-components";

const StyledInputBox = styled.div`
  display: grid;
  grid-template-columns: ${(props) =>
    props.$col === "filter" ? "1fr 3rem" : "1fr 1fr 1fr"};

  align-items: center;
  p {
    text-align: center;
    font-size: 1.2rem;
    color: var(--color-red-800);
  }
  label {
    font-size: 1.5rem;
    color: var(--color-slate-700);
  }
  @media (max-width: 768px) {
    grid-template-columns: ${(props) =>
      props.$col === "filter" ? "1fr ,3rem" : "1fr"};
    grid-template-rows: ${(props) =>
      props.$col === "filter" ? "1fr" : "2rem 1fr 2rem"};
  }
`;
export default function InputBox({ children, label, error, col }) {
  return (
    <StyledInputBox $col={col}>
      <label htmlFor={children?.props.id}>{label}</label>
      {children}
      <p>{error}</p>
    </StyledInputBox>
  );
}
