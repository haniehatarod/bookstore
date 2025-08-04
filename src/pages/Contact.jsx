import { useForm } from "react-hook-form";
import useUser from "../features/Auth/useUser";
import Button from "../ui/Button";
import Form from "../ui/Form";
import Input from "../ui/Input";
import InputBox from "../ui/InputBox";
import styled from "styled-components";
import Loader from "../ui/Loader";
import { toast } from "sonner";
import { HiOutlineLocationMarker, HiOutlineMail } from "react-icons/hi";
import { HiOutlinePhone } from "react-icons/hi2";
import Heading from "../ui/Heading";
import { Link } from "react-router-dom";
import Textarea from "../ui/TextArea";
const StyledContact = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem;
  color: var(--color-slate-700);
  @media (max-width: 768px) {
      grid-template-columns: 1fr ;

    padding: 1rem;
    gap: 2rem;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;
const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  gap: 2rem;
  h2 {
    text-align: center;
  }
`;

export default function ContactUs() {
  const { user, isLoader } = useUser();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { email: user?.email, fullname: user?.user_metadata.fullname },
  });
  function handleForm(data) {
    console.log(data);
    toast.success("We have received your message!");
    reset();
  }
  if (isLoader) return <Loader />;
  return (
    <StyledContact>
      <Content>
        <Heading as="h1">Contact Us</Heading>
        <p>
          <HiOutlineLocationMarker /> <strong>Address:</strong> Tabriz,Iran
        </p>
        <p>
          <HiOutlinePhone /> <strong>Tel:</strong> 000-12345678
        </p>
        <p>
          <HiOutlineMail /> <strong>Email:</strong> support@test.com
        </p>
      </Content>

      <Form onSubmit={handleSubmit(handleForm)}>
        <InputBox error={errors?.fullname?.message}>
          <Input
            type="text"
            id="fullname"
            {...register("fullname", {
              required: "This field can not be empty",
            })}
            placeholder="Fullname"
          />
        </InputBox>
        <InputBox error={errors?.email?.message}>
          <Input
            type="email"
            id="email"
            {...register("email", { required: "This field can not be empty" })}
            placeholder="Email"
          />
        </InputBox>
        <InputBox error={errors?.textarea?.message}>
          <Textarea
            id="textarea"
            {...register("textarea", {
              required: "This field can not be empty",
            })}
            placeholder="Write your message or feedback..."
          />
        </InputBox>
        <Buttons>
          <Button type="button" $variation="glass" as={Link} to={-1}>
            Cancel
          </Button>
          <Button type="submit">Submit</Button>
        </Buttons>
      </Form>
    </StyledContact>
  );
}
