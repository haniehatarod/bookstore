import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Button from "../ui/Button";
import Form from "../ui/Form";
import Input from "../ui/Input";
import InputBox from "../ui/InputBox";
import useSignup from "../features/Auth/UseSignup";
import Spinner from "../ui/Spinner";

const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: flex-end;
  }
`;

const StyledLink = styled(Link)`
  color: var(--color-sky-700);
  margin-left: 0.5rem;

  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  font-size: 1.7rem;
  text-align: center;
`;

const Footer = styled.p`
  font-size: 1.2rem;
  text-align: center;
`;
export default function SignUp() {
  const { register, handleSubmit, formState, getValues, reset } = useForm();
  const { signup, isLoading } = useSignup();
  const navigate = useNavigate();
  const { errors } = formState;

  function onSubmit(data) {
    signup(
      {
        email: data.email,
        password: data.password,
        fullname: data.fullname,
      },
      {
        onSuccess: async () => {
          navigate("/");
        },
        onSettled: () => reset(),
      }
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} $form="form">
      <Title>Sign up</Title>
      <InputBox label="Fullname" error={errors?.fullname?.message}>
        <Input
          type="text"
          id="fullname"
          {...register("fullname", { required: "This Field Required" })}
        />
      </InputBox>
      <InputBox label="Email" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          {...register("email", {
            required: "This Field Required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please Enter a valid Email",
            },
          })}
        />
      </InputBox>
      <InputBox label="Password" error={errors?.password?.message}>
        <Input
          type="password"
          id="password"
          {...register("password", {
            required: "This Field Required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
      </InputBox>
      <InputBox
        label="Confirm Password"
        error={errors?.confirmPassword?.message}
      >
        <Input
          type="password"
          id="confirmPassword"
          {...register("confirmPassword", {
            required: "This Field Required",
            validate: (value) =>
              value === getValues().password || "passwords must be match",
          })}
        />
      </InputBox>
      <Buttons>
        <Button disabled={isLoading}>{isLoading ? <Spinner/>: "Submit"}</Button>
        <Button
          $variation="glass"
          disabled={isLoading}
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
      </Buttons>
      <Footer>
        Already have an account? <StyledLink to="/account">Login</StyledLink>
      </Footer>
    </Form>
  );
}
