import { Outlet } from "react-router-dom";
import styled from "styled-components";
const StyledAccount = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--color-slate-100);
`;
const Main = styled.main`
  display: flex;
  justify-content: center;
`;
export default function AccountLayout() {
  return (
    <StyledAccount>
      <Main>
        <Outlet />
      </Main>
    </StyledAccount>
  );
}
