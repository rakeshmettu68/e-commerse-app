import Header from '../Header'
import PrimedealsSection from '../PrimedealsSection'

import AllProductsSection from '../AllProductsSection'
const Product = ()=>{
    return (
       <>
       <Header/>
       <div className="product-bg">
            <PrimedealsSection/>
            <AllProductsSection/>
       </div>
       </>
    )
}
export default Product