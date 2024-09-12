import {configureStore} from "@reduxjs/toolkit";
import {userReducer} from "./reducers/userReducer";
import { productReducer} from "./reducers/productReducer";
import { productDetailsReducer} from "./reducers/productDetailsReducer";
import {cartReducer} from "./reducers/cartReducer"


const store = configureStore({
    reducer:{
        user:userReducer.reducer,
        product:productReducer.reducer,
        productDetails:productDetailsReducer.reducer,
        cart:cartReducer.reducer,
    },
})

let initialState = {
    
    cart:{
        cartItems: localStorage.getItem("cartItems")
        ? JSON.parse(localStorage.getItem("cartItems"))
        : [],
    },
}
export default store;