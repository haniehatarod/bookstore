import styled from "styled-components";
import Button from "../ui/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Form from "../ui/Form";
import useLogin from "../features/Auth/useLogin";
import { toast } from "sonner";
import InputBox from "../ui/InputBox";
import Input from "../ui/Input";
import MiniSnipper from "../ui/Spinner";

const Buttons = styled.div`
  display: flex;
  justify-content: end;
  gap: 2rem;
`;

const StyledLink = styled(Link)`
  color: var(--color-sky-700);
  &:hover {
    text-decoration: underline;
  }
`;
const StyledInputs = styled.div`
  display: flex;
  gap: 1rem;
  flex-direction: column;
`;
const Title = styled.h1`
  font-size: 1.7rem;
  text-align: center;
`;
const Footer = styled.p`
  font-size: 1.2rem;
  text-align: center;
`;
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { Login, isLoading } = useLogin();
  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      toast.error("email or password wrong!");
      return;
    }
    Login(
      { email, password },
      {
        onSuccess: () => navigate("/"),
      }
    );
  }
  return (
    <Form onSubmit={handleSubmit} $login="Login" $form="form">
      <Title>Login</Title>
      <StyledInputs>
        <InputBox label="Email">
          <Input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </InputBox>
        <InputBox label="Password">
          <Input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputBox>
      </StyledInputs>
      <Buttons>
        <Button
          type="button"
          $variation="glass"
          disabled={isLoading}
          onClick={() => navigate("/")}
        >
          Cancel
        </Button>
        <Button disabled={isLoading}>
          {isLoading ? <MiniSnipper /> : "Submit"}
        </Button>
      </Buttons>
      <Footer>
        Do not have an account?{" "}
        <StyledLink to="/account/signup">Sign Up</StyledLink>
      </Footer>
    </Form>
  );
}
