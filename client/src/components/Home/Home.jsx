import "./Home.scss";

import Banner from "./Banner/Banner";
import Category from "./Category/Category";
import Products from "../Products/Products";

const Home = (categories,products) => {
    return ( <div>
        <Banner/>
        <div className="main-content">
            <div className="layout">
                <Category categories={categories} headingText={"Categories"}/>
                <Products products={products} headingText="Popular Products"/>
            </div>
        </div>
     </div>
    );
};

export default Home;
