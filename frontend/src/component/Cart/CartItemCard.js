import React from "react";
import "./CartItemCard.css";
import { Link } from "react-router-dom";
import {useSelector,useDispatch} from "react-redux"

const CartItemCard = ({ item, deleteCartItems }) => {
  
  return (
    <div className="CartItemCard">
      
      <img src={item.product.images[0].src} alt="ssa" />
      <div>
        <Link to={`/product/${item.product.price}`}>{item.product.name}</Link>
        <span>{`Price: ₹${item.product.price}`}</span>
        <p onClick={() => deleteCartItems(item.product)}>Remove</p>
      </div>
    </div>
  );
};

export default CartItemCard;