import React from "react";
import {Link} from "react-router-dom";
import ReactStars from "react-rating-stars-component";
import Image from "../../images/Image.jpg";
import { addItemsToCart } from "../../actions/cartAction";
import { useDispatch } from "react-redux";
const options = {
    edit:false,
    color: "rgba(20,20,20,0.1)",
    activeColor: "tomato",
    value:2.5,
    
}

const ProductCard =({product }) =>{
    const dispatch=useDispatch;
    const { id } = product._id;
    const quantity=1;
    const addToCartHandler = () => {
        dispatch(addItemsToCart(id,quantity));
        
      };
    return (
        <Link className="productCard" to={`/product/${product._id}`}>
             <img src={product.images[0].src} alt={product.name} />
            <p>{product.name}</p>
            <div>
                <ReactStars {...options} /> <span>{product.numOfReviews} Reviews</span>
            </div>
            <span>{`₹${product.price}`}</span>
            <button onClick={addToCartHandler}>Add to Cart</button>
        </Link>
        


    );
};
export default ProductCard;