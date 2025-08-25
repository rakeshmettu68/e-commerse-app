import { useSelector, } from "react-redux"

import Header from "../Header"

import EmptyCartView from "../EmptyCartView"
import CartSummary from "../../CartSummary"

import CartItem from "../CartItem"

import './index.css'
function Cart(){
    const cartList = useSelector(state=>state.cartList)
    
    const isEmpty = cartList.length === 0
    console.log(cartList)

    const renderCartItems =()=>(
        <div className='cart-content-container'>
            <h1 className='cart-heading'>My Cart</h1>
            <ul className='cart-list-products'>
               {cartList.map(eachItem=>(
                <CartItem key={eachItem.id} cartItemDetails={eachItem}/>
               ))}
            </ul>
            <CartSummary/>
        </div>
    )
    return(
        <>
        <Header/>
        <div className="cart-bg">
           
            {isEmpty ?<EmptyCartView/>:renderCartItems()}
        </div>
        </>
    )
}
export default Cart