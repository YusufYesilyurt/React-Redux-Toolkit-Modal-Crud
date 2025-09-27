import { createSlice } from "@reduxjs/toolkit";
import DB from "../db.json";

const initialState = {
  productList: DB,
  basket: [],
};

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      state.basket.push(action.payload);
    },
    removeFromBasket: (state, action) => {
      const idToRemove = action.payload.id;
      state.basket = state.basket.filter((item) => item.id !== idToRemove);
    },
  },
});
export const { addToBasket, removeFromBasket } = basketSlice.actions;
export default basketSlice.reducer;
