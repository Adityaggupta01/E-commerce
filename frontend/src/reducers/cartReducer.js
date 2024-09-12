import {
    ADD_TO_CART,
    REMOVE_CART_ITEM,
    SAVE_SHIPPING_INFO,
  } from "../constants/cartConstants";
import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  cartItems: localStorage.getItem("cartItems")
        ? JSON.parse(localStorage.getItem("cartItems"))
        : [],
  shippingInfo:{}
};

export const cartReducer = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        ADD_TO_CART(state,action){
        
            const item =action.payload;
            const isItemExist=state.cartItems.find((i)=>i.product._id===item.product._id);
            if(isItemExist){
                state.cartItems=state.cartItems.map((i)=>i.product===isItemExist.product?item:i);
                
            }
            else{
                state.cartItems=[...state.cartItems,item];
            }
        
      },
      REMOVE_CART_ITEM(state,action){
        state.cartItems=state.cartItems.filter((i)=>i.product._id!==action.payload)
      },
      SAVE_SHIPPING_INFO(state,action){
        state.shippingInfo=action.payload
      }
    }
})

export{
    ADD_TO_CART,
    REMOVE_CART_ITEM,
    SAVE_SHIPPING_INFO,
};
export default cartReducer