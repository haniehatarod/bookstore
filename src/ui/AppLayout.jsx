import { Outlet } from "react-router-dom";
import Header from "../ui/Header";
import Sidebar from "../ui/Sidebar";
import styled from "styled-components";
import useSidebarToggle from "../hooks/useSidebarToggle";

const StyledRoot = styled.div`
  display: grid;
  height: 100vh;
  grid-template-columns: 30rem 1fr;
  grid-template-rows: auto 1fr;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
const Main = styled.main`
  background-color: var(--color-slate-50);
  padding: 1rem;
  overflow-y: scroll;
  overflow-x: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
`;

export default function AppLayout() {
  const { toggle, handleToggle } = useSidebarToggle();
  return (
    <StyledRoot>
      <Header onOpen={handleToggle} />
      <Sidebar open={toggle} onClose={handleToggle} />
      <Main>
        <Outlet />
      </Main>
    </StyledRoot>
  );
}
