import React, { Fragment,useEffect, useState } from "react";
import "./Products.css"
import { useSelector,useDispatch } from "react-redux";
import { clearErrors, getProduct } from "../../actions/productAction";
import Loader from "../layout/Loader/Loader";
import ProductCard from "../Home/ProductCard";
import { useParams } from 'react-router-dom';
import Pagination from "react-js-pagination";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import MetaData from "../layout/MetaData";
import { useNavigate } from "react-router-dom";
import {Search} from "./Search"
import {addNewProduct} from "../../actions/productAction"
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import {Cart}from "../Cart/Cart";

const cartIconUrl = 'https://res.cloudinary.com/dnptgmlls/image/upload/v1716034739/Screenshot_2024-05-18_174740_x9l8kc.jpg';




const categories = [
    "Laptop",
    "Footwear",
    "Bottom",
    "Tops",
    "Attire",
    "Camera",
    "SmartPhones"
];
const Products =()=>{
  
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const [keywordd, setKeyword] = useState("");


    const searchSubmitHandler = (e) => {
        e.preventDefault();
        if (keywordd.trim()) {
          navigate(`/products/${keywordd}`);
        } else {
          navigate("/products");
        }
      };
    const [currentPage, setCurrentPage]=useState(1);
    const [price, setPrice] = useState([0, 25000]);
    const [category, setCategory]=useState("");
    const[ratings, setRatings]=useState(0)
    const {products,loading,error,productCount,resultPerPage} = useSelector(state=>state.product.products);
    const { keyword } = useParams();

      //add new product
      const [product, createProduct] = useState({
        name: "",
        description: "",
        stock: "",
      });

      const { name, description, stock } = product;
      const registerSubmit = (e) => {
        e.preventDefault();
    
        const myForm = new FormData();
    
        myForm.set("name", name);
        myForm.set("description", description);
        myForm.set("stock", stock);
        //myForm.set("avatar", avatar);
        dispatch(addNewProduct(myForm));
      };
    

    const setCurrentPageNo=(e)=>{
        setCurrentPage(e)
    }
    const priceHandler = (e, newPrice)=>{
        setPrice(newPrice)
    }

    useEffect(()=>{
        dispatch(getProduct(keyword, currentPage, price, category,ratings))
    },[dispatch, keyword, currentPage, price, category,ratings]);
    return <Fragment>
        {loading?<Loader /> :
        <Fragment>
            
            <MetaData title="PRODUCTS -- ECOMMERCE" />
        <h2 className="productsHeading">Products</h2>
        
        <div className="products">
            <Search/>
            <button className="cartIcon" onClick={() => navigate("/cart")}> <img src={cartIconUrl} alt="Cart Icon" />Cart</button>
            {products && products.map((product)=>(
                <ProductCard key={product._id} product={product}/>
            ))}
        </div>

        <div className="filterBox">
            <Typography>Price</Typography>
            <Slider
              value={price}
              onChange={priceHandler}
              valueLabelDisplay="auto"
              aria-labelledby="range-slider"
              min={0}
              max={25000}
            />
        <Typography>Categories</Typography>
        <ul className="categoryBox">
        {categories.map((category)=>(
            <li
                className="category-link"
                key={category}
                onClick={()=>setCategory(category)}
                >
                    {category}
                </li>
        ))}
        </ul>

        <fieldset>
            <Typography component="legend">Ratings Above</Typography>
            <Slider
                value={ratings}
                onChange={(e, newRating)=>{
                    setRatings(newRating);
                }}
                aria-labelledby="continuous-slider"
                valueLabelDisplay="auto"
                min={0}
                max={5}
                />
        </fieldset>

        </div>
        
        <div className="paginationBox">
            <Pagination 
  activePage={currentPage}
  itemsCountPerPage={resultPerPage}
  totalItemsCount={productCount}
  onChange={setCurrentPageNo}
  nextPageText="Next"
  prevPageText="Prev"
  firstPageText="1st"
  lastPageText="Last"
  itemClass="page-item"
  linkClass="page-link"
  activeClass="pageItemActive"
  activeLinkClass="pageLinkActive"
/>

            
        </div>
        
        
        </Fragment>}
    </Fragment>
};
export default Products