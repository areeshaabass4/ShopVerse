import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Product { title: string; price: number; }
const productsSlice = createSlice({
  name: "products",
  initialState: [] as Product[],
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => action.payload,
  },
});

export const { setProducts } = productsSlice.actions;
export default productsSlice.reducer;
