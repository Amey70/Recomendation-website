import { MdClose } from "react-icons/md";
import prod from"../../../assets/products/earbuds-prod-3.webp";
import { useState } from "react";

import "./CartItem.scss";

const CartItem = () => {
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
    return(
         <div className="cart-products">
        <div className="cart-product">
            <div className="img-container">
                <img src={prod} alt="" />
            </div>
            <div className="prod-details">
                <span className="name">Ear-Buds-Pro</span>
                <MdClose className="close-btn"/>
                <div className="quantity-buttons">
                <span onClick={decrement}>-</span>
                <span>{quantity}</span>
                <span onClick={increment}>+</span>
                </div>
                <div className="text">
                    <span>{quantity}</span>
                    <span>x</span>
                    <span className="highlight">&#8377;{quantity*1000}</span>
                </div>
            </div>
        </div>
    </div>
    );
};

export default CartItem;
