import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

import ProductCard from '../ProductCard';

import { TailSpin } from 'react-loader-spinner'

import './index.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const PrimedealsSection = () => {
  const [data, setData] = useState({
    primeDeals: [],
    apiStatus: apiStatusConstants.initial,
  });

  useEffect(() => {
    const getPrimes = async () => {
      setData(prev => ({ ...prev, apiStatus: apiStatusConstants.inProgress }));

      const jwtToken = Cookies.get('jwt_token');
      const url = 'https://apis.ccbp.in/prime-deals';

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      };

      const response = await fetch(url, options);

      if (response.ok) {
        const fetchedData = await response.json();

        const updatedData = fetchedData.prime_deals.map(product => ({
          title: product.title,
          brand: product.brand,
          price: product.price,
          id: product.id,
          imageUrl: product.image_url,
          rating: product.rating,
        }));

        setData(prev => ({
          ...prev,
          primeDeals: updatedData,
          apiStatus: apiStatusConstants.success,
        }));
      } else if (response.status === 401) {
        setData(prev => ({ ...prev, apiStatus: apiStatusConstants.failure }));
      }
    };

    getPrimes(); // ✅ Don't forget to call the async function
  }, []);

  const renderLoadingView = () => (
  <div className="loader-container" data-testid="loader">
    <TailSpin
      height="50"
      width="50"
      color="#0b69ff"
      ariaLabel="loading"
    />
  </div>
)

  const renderSuccessView = () => {
    const{primeDeals} = data
 return (
      <div className="primedeals-container">
        <h1 className="primedeals-list-heading">Exclusive Prime Deals</h1>
        <ul className="products-list">
          {primeDeals.map(product => (
            <ProductCard productData={product} key={product.id} />
          ))}
        </ul>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="failure-view">
      <p>This is failure view</p>
    </div>
  );

  const { apiStatus } = data;

  switch (apiStatus) {
    case apiStatusConstants.success:
      return renderSuccessView();
    case apiStatusConstants.failure:
      return renderFailureView();
    case apiStatusConstants.inProgress:
      return renderLoadingView();
    default:
      return null;
  }
};

export default PrimedealsSection;
