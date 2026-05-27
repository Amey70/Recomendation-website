import "./Product.scss";
import prod from"../../../assets/products/earbuds-prod-3.webp";
import img1 from"../../../assets/products/earbuds-prod-2.webp";
import img2 from"../../../assets/products/earbuds-prod-1.webp"; 
import img3 from"../../../assets/products/speaker-prod-1.webp";
import img4 from"../../../assets/products/earbuds-prod-5.webp";
import img5 from"../../../assets/products/headphone-prod-1.webp";
import img6 from"../../../assets/products/headphone-prod-2.webp";
import img7 from"../../../assets/products/watch-prod-2.webp";


const Product = () => {
    return (<div className="product-card">
        <div className="thumbnail">
            <img src={prod} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">Ear-Buds-Pro</span>
            <span className="price">&#8377;Rs1000</span>
        </div>

        <div className="thumbnail">
            <img src={img7} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">Realme Watch 6  pro</span>
            <span className="price">&#8377;Rs 5000</span>
        </div>
        
        <div className="thumbnail">
            <img src={img1} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">Realme-Buds-5</span>
            <span className="price">&#8377;Rs 1500</span>
        </div>

        <div className="thumbnail">
            <img src={img2} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">Xaiomi-buds-2</span>
            <span className="price">&#8377;Rs 2000</span>
        </div>
        <div className="thumbnail">
            <img src={img3} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">BOAT Speaker</span>
            <span className="price">&#8377;3000</span>
        </div>
        <div className="thumbnail">
            <img src={img4} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">OPPO-BUDS-2</span>
            <span className="price">&#8377;3000</span>
        </div>

        <div className="thumbnail">
            <img src={img5} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">Airpod-MAX</span>
            <span className="price">&#8377;60000</span>
        </div>

        <div className="thumbnail">
            <img src={img6} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">SONY-WX100</span>
            <span className="price">&#8377;30000</span>
        </div>
        
    </div>
    );
};

export default Product;
