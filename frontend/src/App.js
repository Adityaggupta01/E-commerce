import './App.css';
import { useEffect, useState } from "react";
//import store from "./store";
import Header from "./component/layout/Header/Header.js";
import {BrowserRouter as Router, Route,Routes} from "react-router-dom";
//import webFont from "webfontloader";
import React from "react";
import Footer from "./component/layout/Footer/Footer.js";
import Home from "./component/Home/Home.js"
import Shipping from "./component/Cart/Shipping";
import LoginSignUp from "./component/User/LoginSignUp.js";
//import { useSelector } from "react-redux";
//import { useStripe, useElements } from '@stripe/react-stripe-js';
//import { loadStripe } from "@stripe/stripe-js";
//import { loadUser } from "./actions/userAction";
//import UserOptions from "./component/layout/Header/UserOptions";
import ProductDetails from "./component/Product/ProductDetails";
import Products from "./component/Product/Products.js"
import ConfirmOrder from "./component/Cart/ConfirmOrder";
import Search from "./component/Product/Search.js"
import Profile from "./component/User/Profile";
import Cart from "./component/Cart/Cart";
import ProtectedRoute from "./component/Route/ProtectedRoute";
//import Dashboard from "./component/Admin/Dashboard.js";
import axios from "axios";
import {disableReactDevTools} from '@fvilers/disable-react-devtools';

import NewProduct from "./component/Admin/NewProduct";
import CreateEmployee from "./component/Admin/newEmployee";
import SpeechToText from './component/speechToText';




function App() {
  
  window.addEventListener("contextmenu", (e) => e.preventDefault());
  return (
    <Router>
      {/* <h1>Speech Navigation Demo</h1>
      <SpeechToText /> */}
      <Header />
      

      <Routes>
      <Route path="/create-employee" element={<CreateEmployee />} />
      <Route exact path="/product/:id" element={<ProductDetails />} />
      <Route exact path="/products" element={<Products />} />
      <Route path="/products/:keyword" element={<Products />} />
      <Route
          exact
          path="/admin/product"
          
          element={<NewProduct/>}
        />
      <Route exact path="/search" element={<Search />} />
      <Route exact path="/" element={<Home />} />
      <Route exact path="/login" element={<LoginSignUp/>} />
      <Route exact path="/account" element={<Profile/>} />
      <Route exact path="/cart" element={<Cart/>} />
      <Route exact path="/shipping" element={<Shipping/>} />
      <Route exact path="/order/confirm" element={<ConfirmOrder/>} />
      </Routes>
      <Footer />
      
    </Router>
  );
    
  /*const [products,setProducts]=useState([]);
 useEffect(()=>{
  axios.get('api/v1/products')
  .then((response)=>{
    console.log(response.data); // Check if it's an array
    setProducts(response.data);
  })
 },[])
 /*
 return (
  <div>
    {products.map((product) => (
      <div key={product.id}>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        
      </div>
    ))}
  </div>
);*/
 
}

export default App;
