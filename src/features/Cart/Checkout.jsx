import Button from "../../ui/Button";
import Form from "../../ui/Form";
import Input from "../../ui/Input";
import InputBox from "../../ui/InputBox";
import Spinner from "../../ui/Spinner";
import Modal from "../../ui/Modal";
import Buttons from "../../ui/Buttons";
import Loader from "../../ui/Loader";
import useInsertOrders from "../Orders/useInsertOrders";
import { useDispatch } from "react-redux";
import { clearCart } from "../../store/cartSlice";
import useInsertOrderDetails from "../Orders/useInsertOrderDetails";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "../../utils/helpers";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import Textarea from "../../ui/TextArea";
const StyledCheckout = styled.div``;
const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
`;
export default function Checkout({ totalPrice, length }) {
  const { handleSubmit, register, formState } = useForm();
  const { errors } = formState;
  const navigate = useNavigate();
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const { insertOrder, insertOrderLoading } = useInsertOrders();
  const { insertOrderDetails, insertOrderDetailsLoading } =
    useInsertOrderDetails();
  const dispatch = useDispatch();
  function orderRegister(data) {
    localStorage.setItem("address", JSON.stringify(data));
    insertOrder(
      {
        totalPrice: totalPrice,
        numItems: length,
        status: "Registered",
        paymentStatus: "Paid",
      },
      {
        onSuccess: (data) => {
          const orderId = data?.[0].id;
          cartItems.map((item) =>
            insertOrderDetails(
              {
                orderId: orderId,
                bookId: item.id,
                title: item.title,
                totalPrice: item.totalPrice,
                quantity: item.quantity,
                regularPrice: item.regularPrice,
                image: item.image,
              },
              {}
            )
          );
          navigate(-1);
          dispatch(clearCart());
        },
      }
    );
  }
  return (
    <Modal>
      <StyledCheckout>
        <Info>
          <div>TotalQuantity: {length} book</div>
          <div>TotalPrice: {formatCurrency(totalPrice)}</div>
        </Info>
        <Modal.Open modal="checkout">
          <Button>Confirm Order & Pay</Button>
        </Modal.Open>
        <Modal.Window name="checkout">
          <Form $login="modal" onSubmit={handleSubmit(orderRegister)}>
            <InputBox label="Fullname" error={errors?.fullname?.message}>
              <Input
                type="text"
                id="fullname"
                placeholder="fullname"
                {...register("fullname", {
                  required: "This field can not be empty",
                })}
              />
            </InputBox>

            <InputBox label="Address" error={errors?.address?.message}>
              <Textarea
                id="address"
                placeholder="address"
                {...register("address", {
                  required: "This field can not be empty",
                })}
              />
            </InputBox>
            <InputBox label="postalCode" error={errors?.postalCode?.message}>
              <Input
                type="number"
                id="postalCode"
                placeholder="postalCode"
                {...register("postalCode", {
                  required: "This field can not be empty",
                })}
              />
            </InputBox>
            <Buttons>
              <Modal.Close>
                <Button $variation="glass" type="button">
                  Cancel
                </Button>
              </Modal.Close>
              <Button disabled={insertOrderLoading} type="submit">
                {insertOrderLoading && insertOrderDetailsLoading ? (
                  <Spinner />
                ) : (
                  "Submit"
                )}
              </Button>
            </Buttons>
          </Form>
        </Modal.Window>
      </StyledCheckout>
    </Modal>
  );
}
