import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const stateFormLocal = () => {
  return (
    JSON.parse(localStorage.getItem("products")) ?? {
      products: [],
      allProducts: 0,
      price: 0,
    }
  );
};

const productSlice = createSlice({
  name: " products",
  initialState: stateFormLocal(),
  reducers: {
    addProduct: (state, { payload }) => {
      const product = state.products.find((prod) => prod.id == payload.id);
      if (product) {
        toast.warn("Product already added to your cart !");
      } else {
        state.products = [...state.products, payload];
      }
      productSlice.caseReducers.calculateTotal(state);
    },
    removeProduct: (state, { payload }) => {
      state.products = state.products.filter(
        (product) => product.id != payload,
      );
      productSlice.caseReducers.calculateTotal(state);
    },
    incrementAmount: (state, { payload }) => {
      const item = state.products.find((product) => product.id == payload);
      item.amount += 1;
      productSlice.caseReducers.calculateTotal(state);
    },
    decrementAmount: (state, { payload }) => {
      const item = state.products.find((product) => product.id == payload);
      item.amount -= 1;
      productSlice.caseReducers.calculateTotal(state);
    },
    calculateTotal: (state) => {
      let allProductsCounter = 0;
      let allProductsPrice = 0;
      state.products.forEach((product) => {
        allProductsPrice += product.amount * product.price;
        allProductsCounter += product.amount;
      });

      state.allProducts = allProductsCounter;
      state.price = allProductsPrice;
      localStorage.setItem("products", JSON.stringify(state));
    },
  },
});

export const {
  addProduct,
  removeProduct,
  incrementAmount,
  decrementAmount,
  allProducts,
  price,
} = productSlice.actions;
export default productSlice.reducer;
