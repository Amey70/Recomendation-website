import { useState } from "react";

import RelatedProducts from "./RelatedProducts/RelatedProducts";
import{
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaPinterest,
    FaCartPlus,
}from"react-icons/fa";
import prod from"../../assets/products/earbuds-prod-3.webp";
import "./SingleProduct.scss";  
const SingleProduct = () => {
    const [quantity,setQuantity]=useState(1);

    const increment = ()=>{
        setQuantity((prevState) =>prevState+1 )

    };
    const decrement = ()=>{
        setQuantity((prevState) =>{
            if (prevState===1) return 1;
            return prevState - 1;
        } );

    };
    return (
    <div className="single-product-main-content">
        <div className="layout">
            <div className="single-product-page">
                <div className="left">
                    <img src={prod} alt="" />
                </div>
                
                <div className="right">
                    <span className="name">Ear-Buds-Pro</span>
                    <span className="price">RS 1000</span>
                    <span className="desc">
Introducing our SupremeSound Earbuds: Immerse yourself in crystal-clear audio with advanced noise-canceling technology. Enjoy ergonomic comfort, intuitive touch controls, and seamless Bluetooth 5.0 connectivity. With up to 10 hours of playtime and a durable design, these earbuds are your perfect audio companion for any adventure</span>

                    <div className="cart-buttons">
                        <div className="quantity-buttons">
                            <span onClick={decrement}>-</span>
                            <span>{quantity}</span>
                            <span onClick={increment}>+</span>
                        </div>
                        <button className="add-to-cart-button">
                            <FaCartPlus size={20}/>
                            Add To Cart
                        </button>
                    </div>

                    <span className="divider"/>
                    
                    <div className="info-item">
                      <span className="text-bold">
                        Category:
                       <span>Headphones</span>
                      </span>
                      <span className="text-bold">
                        Share:
                       <span className="social-icons">
                        <FaFacebookF size={16}/>
                        <FaTwitter size={16}/>
                        <FaInstagram size={16}/>
                        <FaLinkedinIn size={16}/>
                        <FaPinterest size={16}/>
                       </span>
                      </span>
                    </div>
                </div>
            </div>
            <RelatedProducts/>
        </div>
    </div>
    );
};

export default SingleProduct;
