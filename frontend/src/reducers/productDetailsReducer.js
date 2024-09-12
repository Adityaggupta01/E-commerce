import {
    PRODUCT_DETAILS_REQUEST,
    PRODUCT_DETAILS_SUCCESS,
    PRODUCT_DETAILS_FAIL,
    CLEAR_ERRORS,
  } from "../constants/productConstants";

  import { createSlice } from '@reduxjs/toolkit';


  const initial_product_state = {
    product:{}
      };
      
  
  export const productDetailsReducer = createSlice({
    name: 'productDetails',
    initialState:
    initial_product_state,
    reducers: {
      PRODUCT_DETAILS_REQUEST:(state) => {
        state.loading = true;
        state.product = {};
      },
      PRODUCT_DETAILS_SUCCESS:(state, action)=>{
        state.loading = false;
          //state.push.product = action;
          state.product = action.payload;
          
          
      },
      PRODUCT_DETAILS_FAIL: (state, action) => {
        state.loading = false;
        state.error=action.payload;
      },
      CLEAR_ERRORS: (state,action) => {
        state.error = null;
      }
    },
      
  });

  export {
    PRODUCT_DETAILS_REQUEST,
    PRODUCT_DETAILS_SUCCESS,
    PRODUCT_DETAILS_FAIL,
    
    CLEAR_ERRORS,
  
  };
 