import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  cartItems: [], 
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add(state, action) {
      const existingItem = state.cartItems.find(
        item => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.qty = (existingItem.qty || 1) + 1;
      } else {
        state.cartItems.push({...action.payload, qty: 1});
      }
    },
    decrease(state, action) {
      const existingItem = state.cartItems.find(
        item => item.id === action.payload,
      );

      if (existingItem) {
        if (existingItem.qty > 1) {
          existingItem.qty -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            item => item.id !== action.payload,
          );
        }
      }
    },
    empty(state) {
      state.cartItems = [];
    },
  },
});

export const {add, empty, decrease} = cartSlice.actions;
export default cartSlice.reducer;
