import styled from "styled-components";

const Nav = styled.nav`
  display: flex;
  align-items: start;
  justify-content: center;
  border-bottom: 1px solid var(--color-slate-200);
  padding: 0.5rem;
`;
const List = styled.ul`
  width: 100%;
`;
export default function MainNav({ children }) {
  return (
    <Nav>
      <List>{children}</List>
    </Nav>
  );
}
