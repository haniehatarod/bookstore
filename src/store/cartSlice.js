import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const existingItem = state.cart.find(
        (book) => book.id === action.payload.id
      );
      if (!existingItem) {
        state.cart.push({
          id: action.payload.id,
          title: action.payload.title,
          author: action.payload.author,
          image: action.payload.image,
          regularPrice: action.payload.regularPrice,
          totalPrice: action.payload.regularPrice,
          quantity: 1,
        });
      } else {
        (existingItem.quantity = existingItem.quantity + 1),
          (existingItem.totalPrice =
            existingItem.totalPrice + existingItem.regularPrice);
        //total=2$ , quantity=1
        //quantity=2 ,total=2(quantity)+2$
      }
      updateLocalStorage(state.cart);
    },
    removeItem(state, action) {
      const existingItem = state.cart.find(
        (book) => book.id === action.payload.id
      );

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
          existingItem.totalPrice =
            existingItem.quantity * existingItem.regularPrice;
        } else {
          state.cart = state.cart.filter(
            (book) => book.id !== action.payload.id
          );
        }
        updateLocalStorage(state.cart);
      }
    },

    clearCart(state) {
      state.cart = [];
      updateLocalStorage(state.cart);
    },
    clearRow(state, action) {
      state.cart = state.cart.filter((book) => book.id !== action.payload.id);
      updateLocalStorage(state.cart);
    },
  },
});
function updateLocalStorage(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
export const { addItem, removeItem, clearCart, clearRow } = cartSlice.actions;
export default cartSlice.reducer;
