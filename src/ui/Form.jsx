import styled from "styled-components";

const Form = styled.form`
  background-color: ${(props) =>
    props.$form === "form" ? "var(--color-sky-0)" : "inherit"};
  display: grid;
  gap: ${(props) =>
    props.$login === "Login" || props.$login === "modal" ? "2rem" : "1rem"};
  grid-template-columns: ${(props) =>
    props.$login === "Login" ? "40rem" : "auto"};
  padding: ${(props) => (props.$form === "form" ? "4rem 2rem" : "0.5rem")};
  border-radius: var(--border-radius-sm);
  box-shadow: ${(props) =>
    props.$form === "form" ? "var(--shadow-sm)" : "none"};
  @media (max-width: 768px) {
    grid-template-columns: ${(props) =>
      props.$login === "Login" ? "auto" : "auto"};
  }
`;
export default Form;
