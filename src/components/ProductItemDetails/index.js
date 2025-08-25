import {Link,useParams} from 'react-router-dom'
import {useState,useEffect} from 'react'

import { useDispatch,} from 'react-redux'

import Header from '../Header'

import SimilarProductItem from '../SimilarProductItem'

import Cookies from 'js-cookie'

import{ThreeDots} from 'react-loader-spinner'

import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'

import './index.css'



const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

function ProductItemDetails(){
    const[data,setProductData] = useState({
        productData:{},
        similarProductsList:[],
        quantity:1,
        apiStatus:apiStatusConstants.initial
    })
    const{id} = useParams()

   
    const dispatch = useDispatch()

    const addItemToCart = ()=>{
        const{productData,quantity} = data
        const newItem = {...productData,quantity}
        dispatch({type:'ADD_ITEM',payload:newItem})
    }

    const getFormattedData = data => ({
    availability: data.availability,
    brand: data.brand,
    description: data.description,
    id: data.id,
    imageUrl: data.image_url,
    price: data.price,
    rating: data.rating,
    title: data.title,
    totalReviews: data.total_reviews,
  })

    useEffect(()=>{
        const getProducts = async ()=>{

            setProductData(prevState=>({...prevState,apiStatus:apiStatusConstants.inProgress}))

           

            const apiUrl = `https://apis.ccbp.in/products/${id}`

            const jwtToken = Cookies.get('jwt_token')

            const options = {
                headers:{
                    Authorization:`Bearer ${jwtToken}`
                },
                method:"GET"
            }
            const response = await fetch(apiUrl,options)
            if(response.ok){
                const fetchedData = await response.json()
                const updatedData = getFormattedData(fetchedData)
                const updatedSimilarProductsData = fetchedData.similar_products.map(
        eachSimilarProduct => getFormattedData(eachSimilarProduct),
                )
                setProductData(prevState=>({
                    ...prevState,
                    apiStatus:apiStatusConstants.success,
                    productData:updatedData,
                    similarProductsList:updatedSimilarProductsData
                }))                                                          
            }else{
                setProductData(prevState=>({...prevState,apiStatus:apiStatusConstants.failure}))
            }
        }
        getProducts()
    },[id])

    const renderLoadingView = ()=>(
        <div className='loading-container'>
           <ThreeDots 
            height="50"
            width="50"
            color="#0b69ff"
            ariaLabel="loading"/>

        </div>
    )

    const onDecreaseQuantity = ()=>{
        const{quantity} = data
        if(quantity >1){
            setProductData(prevState=>({...prevState,quantity:prevState.quantity-1}))
        }
    }

    const onIncreaseQuantity = ()=>{
           setProductData(prevState=>({...prevState,quantity:prevState.quantity+1}))
    }
    
    const renderSuccessView = ()=>{
        const{availability,brand,description,imageUrl,price,rating,title,totalReviews} = data.productData
        return(
            <div className='product-detail-success-view'>
                <div className='product-details-container'>
                    <img src={imageUrl} className='product-image' alt="product img"/>
                    <div className="product">
                        <h1 className="product-name">{title}</h1>
                        <p className="price-details">RS {price}/</p>
                        <div className="rating-and-reviews-container">
                            <div className="rating-container">
                                <p className="rating">{rating}</p>
                                <img
                                    src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                                    alt="star"
                                    className="star"
                                    />
                            </div>
                             <p className="reviews-count">{totalReviews} Reviews</p>
                               
                        </div>
                        <p className='product-description'>{description}</p>
                        
                        <div className="label-value-container">
                            <p className="label">Available:</p>
                            <p className="value">{availability}</p>
                        </div>
                        <div className="label-value-container">
                            <p className="label">Brand:</p>
                            <p className="value">{brand}</p>
                        </div>
                        <hr className="horizontal-line" />
                        <div className="quantity-container">
                            <button 
                            type='button'
                            onClick={onDecreaseQuantity}
                            className="quantity-controller-button"
                            data-testid='minus'>
                                <BsDashSquare className="quantity-controller-icon"/>
                            </button>
                            <p className='quantity'>{data.quantity}</p>
                            <button
                            type='button'
                            onClick={onIncreaseQuantity}
                             className="quantity-controller-button"
                            data-testid='plus'
                            
                            >
                                <BsPlusSquare className="quantity-controller-icon"/>
                            </button>
                        </div>
                        <button
                            type="button"
                            className="button add-to-cart-btn"
                            data-testid="addToCartButton"
                            onClick={addItemToCart}
                            >
                            ADD TO CART
                        </button>
                    </div>

                </div>
                <h1 className="similar-products-heading">Similar Products</h1>
                <ul className="similar-products-list">
                    {data.similarProductsList.map(eachItem=>(
                        <SimilarProductItem key={eachItem.id} productDetails ={eachItem}/>
                    ))}

                </ul>
            </div>
        )
    }

    const renderFailureView =()=>(
         
    <div className="product-details-error-view-container">
      <img
        alt="error view"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        className="error-view-image"
      />
      <h1 className="product-not-found-heading">Product Not Found</h1>
      <Link to="/products">
        <button type="button" className="button">
          Continue Shopping
        </button>
      </Link>
    </div>
  )

    


    const renderProductsViews = ()=>{
        const {apiStatus} = data;
        switch(apiStatus){
            case apiStatusConstants.success:
                return renderSuccessView()
            case apiStatusConstants.failure:
                return renderFailureView()
            case apiStatusConstants.inProgress:
                return renderLoadingView()
            default:
                return ''
        }
    }

    return(
        <>
        <Header/>
        <div className='product-items-detail-container'>
            {renderProductsViews()}
        </div>
        </>
    )
}
export default ProductItemDetails