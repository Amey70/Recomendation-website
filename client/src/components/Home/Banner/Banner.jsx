import "./Banner.scss";
import BannerImg from"../../../assets/banner-img.png";

const Banner = () => {
    return <div className="hero-banner">
       <div className="content">
        <div className="textcontent">
            <h1>SALES</h1>
            <p> 50% off All BOAT PRODUCTS 
                EXTRA 10% off on HDFC card
                </p>
                <div className="ctas">
                    <div className="banner-ctas">Read more</div>
                    <div className="banner-ctas v2">Shop Now</div>
                </div>
        </div>
        <img className="banner-img" src={BannerImg} alt=""/>
       </div>
    </div>;
};

export default Banner;
