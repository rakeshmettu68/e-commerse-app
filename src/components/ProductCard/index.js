import {Link} from 'react-router-dom'

import './index.css'

const ProductCard = (props)=>{
    const {title,brand,id,price,imageUrl,rating} = props.productData;
    return(
    <li className="product-item">
     <Link to={`/products/${id}`} className="link-item">
      <img src={imageUrl} alt={title} className='logo-item'/>
     
        <h2 className="title">{title}</h2>
        <p className="brand">{brand}</p>
        <div className="product-details">
            <p className="price">RS {price}/-</p>
            <div className="rating-container">
                    <p className="rating">{rating}</p>
                    <img
                    src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                    alt="star"
                    className="star"
                    />
            </div>
        </div>

     
      </Link>
    </li>
    )
}
export default ProductCard