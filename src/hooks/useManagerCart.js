import { useDispatch } from "react-redux";
import { addItem, clearRow, removeItem } from "../store/cartSlice";

export default function useManagerCart(book) {
  const dispatch = useDispatch();

  function handleAddToCart() {
    dispatch(
      addItem({
        ...book,
      })
    );
  }
  function handleRemoveFromCart() {
    dispatch(
      removeItem({
        ...book,
      })
    );
  }
  function handleRemoveOneRow() {
    dispatch(
      clearRow({
        ...book,
      })
    );
  }

  return {
    handleAddToCart,
    handleRemoveFromCart,
    handleRemoveOneRow,
  };
}
