import { useDispatch } from 'react-redux'

import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import './index.css'
function CartItem(props){

    const dispatch = useDispatch()
      const{cartItemDetails} = props
      const{brand,title,price,imageUrl,quantity,id} = cartItemDetails
      const totalPrice = price*quantity

      const onDecreaseItemQuantity = ()=>{
        dispatch({type:'DECREASE_QUANTITY',payload:{id:id}})
      }

      const onIncreaseItemQuantity = ()=>{
        dispatch({type:'INCREASE_QUANTITY',payload:{id:id}})
      }

      const onRemoveCartItem = ()=>{
        dispatch({type:'REMOVE_ITEM',payload:{id:id}})
      }

      
    return(
        <li className="cart-item">
            <img src={imageUrl} alt='product img' className='cart-product-img'/>
            <div className='cart-item-details-container'>
                <div className='cart-product-title-brand-container'>
                    <h1 className='cart-product-title'>{title}</h1>
                    <p className='cart-product-brand'>{brand}</p>
                </div>
                <div className='cart-product-quantity-container'>
                    <button 
                    type='button'
                    data-testid='minus'
                    className='quantity-controller-button'
                    onClick = {onDecreaseItemQuantity}
                    >
                        <BsDashSquare color="#52606D" size={12} />
                    </button>
                    <p className='cart-quantity'>{quantity}</p>
                    <button 
                    type='button'
                    data-testid='plus'
                    className='quantity-controller-button'
                    onClick={onIncreaseItemQuantity}
                    >
                        <BsPlusSquare color='#52606D' size={12}/>
                    </button>
                </div>
                <div className="total-price-remove-container">
                    <p className="cart-total-price">Rs {totalPrice}/-</p>
                    <button
                        className="remove-button"
                        type="button"
                        onClick={onRemoveCartItem}
                    >
                        Remove
                    </button>
                </div>
                 <button
            className="delete-button"
            type="button"
            onClick={onRemoveCartItem}
            data-testid="remove"
          >
            <AiFillCloseCircle color="#616E7C" size={20} />
          </button>

            </div>

        </li>
    )

}
export default CartItem

