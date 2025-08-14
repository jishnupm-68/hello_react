import { useDispatch, useSelector } from "react-redux";
import ItemList from "../ItemList";
import { clearCart } from "../utils/cartslice";

const Cart = ()=>{
    const dispatch = useDispatch()
    const handleClearCart =()=>{
        dispatch(clearCart())
    }
    const cartItems = useSelector((store)=>store.cart.items)
    console.log("cart items")
 return (
    <div className="p-5 m-5 bg-blue-100 text-center ">
       <div className="w-6/12 m-auto p-5 ">
       {cartItems.length===0? <h1 className="text-shadow-amber-900">Please add items to the cart</h1>:
       <button className="px-3 mx-3 bg-blue-400 text-white rounded-lg"
       onClick={handleClearCart}>Clear cart</button>}
         <ItemList items={cartItems}/>
        </div>
    </div>
 )
}
export default Cart;
