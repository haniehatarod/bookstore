import { Outlet, useNavigate } from "react-router-dom";
import useUser from "../features/Auth/useUser";
import Loader from "./Loader";
import styled from "styled-components";
import { useEffect } from "react";
const FullPage = styled.div`
  height: 100vh;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export default function Protected() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useUser();
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/account");
  }, [isAuthenticated, navigate, isLoading]);
  if (isLoading) {
    return (
      <FullPage>
        <Loader />
      </FullPage>
    );
  }
  if (isAuthenticated) return <Outlet />;
}
