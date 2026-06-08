import { CartState } from "@/type/type";
import { createSlice } from "@reduxjs/toolkit";


const initialState: CartState = {
    cart: [],
};

export const cartSlice = createSlice({
    name: "cart",
    initialState,

    reducers: {
        addToCart: (state, action) => {
            const existingProduct = state.cart.find(
                (item) => item._id === action.payload._id
            );

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                state.cart.push({
                    ...action.payload,
                });
            }
        },

        deleteProduct: (state, action) => {
            state.cart = state.cart.filter(
                (item) => item._id !== action.payload._id
            );
        },

        ProductIncrement: (state, action) => {
            const product = state.cart.find(
                (item) => item._id === action.payload._id
            );

            if (product) {
                product.quantity += 1;
            }
        },

        ProductDecrement: (state, action) => {
            const product = state.cart.find(
                (item) => item._id === action.payload._id
            );

            if (product && product.quantity > 1) {
                product.quantity -= 1;
            }
        },

        productBuyNow: (state, action) => {
            state.cart = [];
            state.cart = [
                {
                    ...action.payload,
                    quantity: 1,
                },
            ];
        },

        clearProduct: (state) => {
            state.cart = [];
        },
    },
});

export const {
    addToCart,
    deleteProduct,
    ProductIncrement,
    ProductDecrement,
    productBuyNow,
    clearProduct,
} = cartSlice.actions;

export default cartSlice.reducer;