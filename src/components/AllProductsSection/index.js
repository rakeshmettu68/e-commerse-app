import {useState,useEffect} from 'react';

import Cookies from 'js-cookie'

import FilterGroups from '../FilterGroups';
import ProductHeader from '../ProductHeader'
import ProductCard from '../ProductCard'

import {ThreeDots} from 'react-loader-spinner';

import './index.css'
const categoryOptions = [
  {
    name: 'Clothing',
    categoryId: '1',
  },
  {
    name: 'Electronics',
    categoryId: '2',
  },
  {
    name: 'Appliances',
    categoryId: '3',
  },
  {
    name: 'Grocery',
    categoryId: '4',
  },
  {
    name: 'Toys',
    categoryId: '5',
  },
]

const sortbyOptions = [
  {
    optionId: 'PRICE_HIGH',
    displayText: 'Price (High-Low)',
  },
  {
    optionId: 'PRICE_LOW',
    displayText: 'Price (Low-High)',
  },
]

const ratingsList = [
  {
    ratingId: '4',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
  },
  {
    ratingId: '3',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
  },
  {
    ratingId: '2',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
  },
  {
    ratingId: '1',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}


const AllProductsSection  = ()=>{
    const [data,setData] = useState({
        apiStatus:apiStatusConstants.initial,
        activeOptionId:sortbyOptions[0].optionId,
        activeCategoryId:'',
        activeRatingId:'',
        searchInput:'',
        productsList:[],
        enterInput:0

    })

    const { activeCategoryId, activeOptionId, activeRatingId,enterInput } = data;

   
    useEffect(() => {

      const getProducts = async () => {

        setData(prev => ({
          ...prev,
          apiStatus: apiStatusConstants.inProgress,
        }));
        
        const {searchInput} = data

        const apiUrl = `https://apis.ccbp.in/products?sort_by=${activeOptionId}&category=${activeCategoryId}&title_search=${searchInput}&rating=${activeRatingId}`;
        const jwtToken = Cookies.get('jwt_token');

        const options = {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        };

        try {
          const response = await fetch(apiUrl, options);
          if (response.ok) {
            const fetchedData = await response.json();
            const updatedData = fetchedData.products.map(product => ({
              title: product.title,
              brand: product.brand,
              price: product.price,
              id: product.id,
              imageUrl: product.image_url,
              rating: product.rating,
            }));
            setData(prev => ({
              ...prev,
              productsList: updatedData,
              apiStatus: apiStatusConstants.success,
            }));
          } else {
            setData(prev => ({
              ...prev,
              apiStatus: apiStatusConstants.failure,
            }));
          }
        } catch (error) {
          setData(prev => ({
            ...prev,
            apiStatus: apiStatusConstants.failure,
          }));
        }
      };

      getProducts();
    }, [
     activeCategoryId, activeOptionId, activeRatingId,enterInput
    ]);

    const updateOptionsId = (id)=>{
      const option = sortbyOptions.find(eachItem=>eachItem.optionId === id)
      const{optionId} = option
      setData(prevState=>({...prevState,activeOptionId:optionId}))
    }

     

   
  const renderSuccessView = ()=>{
    const{activeOptionId,productsList} = data
    const isEmpty = productsList.length >0

    return isEmpty ?
      (
      <div className="success-container">
        <ProductHeader activeOptionId={activeOptionId} updateOptionsId={updateOptionsId} sortbyOptions ={sortbyOptions}/>
        <ul className="products-list">
          {productsList.map(eachItem=>(
            <ProductCard key={eachItem.id} productData={eachItem}/>
          ))}
        </ul>
      </div>
      ) :(
         <div className="no-products-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
          className="no-products-img"
          alt="no products"
        />
        <h1 className="no-products-heading">No Products Found</h1>
        <p className="no-products-description">
          We could not find any products. Try other filters.
        </p>
      </div>
      )

      
    
  }

  const renderLoadingView = ()=>(
    <div className="loader-container" data-testid="loader">
        <ThreeDots
          height="50"
          width="50"
          color="#0b69ff"
          ariaLabel="loading"
        />
      </div>
  )

  const renderFailureView = ()=>(
     <div className="products-error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
        alt="all-products-error"
        className="products-failure-img"
      />
      <h1 className="product-failure-heading-text">
        Oops! Something Went Wrong
      </h1>
      <p className="products-failure-description">
        We are having some trouble processing your request. Please try again.
      </p>
    </div>
  )
     
   

    const displayProductsView = ()=>{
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

      const updateCategoryId = id=>{
       
        setData(prevState=>({...prevState,activeCategoryId:id}))
    }

    const updateRatingId = id=>{
       
        
        setData(prevState=>({...prevState,activeRatingId:id}))
    }

   

    const updateSearchInput = value=>{
      setData(prevState=>({...prevState,searchInput:value}))
    }

     const enterSearchInput = ()=>{
      setData(prevState=>({...prevState,enterInput:prevState.enterInput+1}))

    }

    
   
    return(
        <div className="all-products-section">
            <FilterGroups
              categoryOptions ={categoryOptions}
              activeCategoryId = {data.activeCategoryId}
              updateCategoryId = {updateCategoryId}

              activeRatingId ={data.activeRatingId}
              ratingsList ={ratingsList}
              updateRatingId ={updateRatingId}

              serachInput ={data.searchInput}
              updateSearchInput = {updateSearchInput}
              enterSearchInput = {enterSearchInput}
            
            />
            <div className="all-products-container">
            {displayProductsView()}
            </div>

        </div>
    )
}
export default AllProductsSection
