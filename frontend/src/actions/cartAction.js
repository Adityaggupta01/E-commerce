import {
    ADD_TO_CART,
    REMOVE_CART_ITEM,
    SAVE_SHIPPING_INFO,
  } from "../constants/cartConstants";
  import axios from "axios";
  import cartReducer from "../reducers/cartReducer";
  
  // Add to Cart
  export const addItemsToCart = (id, quantity=1) => async (dispatch, getState) => {
    
    const { data } = await axios.get(`/api/v1/product/${id}`);
    const product=data.product
    dispatch(cartReducer.actions.ADD_TO_CART({product,quantity}))
    
    
    
    localStorage.setItem("cartItems", JSON.stringify(getState().cart.cartItems));
    
  };
  
  // REMOVE FROM CART
  export const removeItemsFromCart = (id,quantity) => async (dispatch, getState) => {
    dispatch(cartReducer.actions.REMOVE_FROM_CART({id,quantity}));
  
    localStorage.setItem("cartItems", JSON.stringify(getState().cart.cartItems));
  };
  
  // SAVE SHIPPING INFO
  export const saveShippingInfo = (data) => async (dispatch) => {
    dispatch({
      type: SAVE_SHIPPING_INFO,
      payload: data,
    });
  
    localStorage.setItem("shippingInfo", JSON.stringify(data));
  };