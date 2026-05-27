import "./Category.scss";
import cat1 from"../../../assets/category/cat-1.jpg";
import cat2 from"../../../assets/category/cat-2.jpg";
import cat3 from"../../../assets/category/cat-3.jpg";
import cat4 from"../../../assets/category/cat-4.jpg";
import { useNavigate } from "react-router-dom";


const Category = ({categories,innerPage,headingText}) => {
   const navigate = useNavigate()
    return(
      <div className="shop-by-category" onClick={()=> navigate("/category/"+innerPage)}>
          {!innerPage && <div className="sec-heading">{headingText}</div>}


        <div className="categories">
          <div className="category">
             <img src={cat1} alt=""/> 
          </div>
          <div className="category">
             <img src={cat2} alt=""/>
          </div>
          <div className="category">
             <img src={cat3} alt=""/>
          </div>
          <div className="category">
             <img src={cat4} alt=""/>
          </div>
        </div>
    </div>
    );
};

export default Category;
