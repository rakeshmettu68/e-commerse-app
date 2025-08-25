import { createStore } from 'redux';

const initialList = { cartList: [] };

const counterReducer = (state = initialList, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = state.cartList.find(eachItem=>eachItem.id === action.payload.id)
      if(item){
        return {...state,cartList:state.cartList.map(eachItem=>eachItem.id === action.payload.id?{...eachItem,
          quantity:action.payload.quantity+eachItem.quantity
        }:eachItem)}
      }else{
        return{...state,cartList:[...state.cartList,action.payload]}
      }
    }

    case 'INCREASE_QUANTITY': {
      return {
        ...state,
        cartList: state.cartList.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
    }

    case 'DECREASE_QUANTITY': {
      const isItem = state.cartList.find(item=>item.id === action.payload.id)
      if(isItem && isItem.quantity === 1){
        return {...state,cartList:state.cartList.filter(item=>item.id !== action.payload.id)}
      }else{
        return{...state,cartList:state.cartList.map(item=>item.id === action.payload.id?{...item,quantity:item.quantity-1}:{...item})}
      }
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        cartList: state.cartList.filter(
          item => item.id !== action.payload.id
        ),
      };
    }

    default:
      return state;
  }
};

const store = createStore(counterReducer);
export default store;
