
import ShoppingCartItem from "./ShoppingCartItem";
import { useDispatch, useSelector } from "react-redux";
import { clear,checkout } from "../../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const ShoppingCartComponent = () => {
    const dispatch = useDispatch();
    const state= useSelector((state)=>state.cart.selectedItems);
    const total=useSelector((state)=>state.cart.total);
    const navigate=useNavigate();



    return (
        <div>
            <h1 className="text-xl font-bold text-blue-950 border-b p-2 mx-6">My Cart</h1>
            <div className="shopping-cart-container p-6 flex w-full">
                <div className="left-box w-3/5 px-4">
                    <div className="cart-items-box ">
                        {state.map(item => <ShoppingCartItem key={`${item.id}-${item.categories}`} selecteditemData={item} />)}
                    </div>
                                {state.length===0 &&  <h2 className="text-2xl text-blue-950">product not found!</h2>}
                </div>
                <div className="right-box w-2/5">
                    <div className="h-full your-invoice w-full">
                        <h3 className="text-lg font-bold text-blue-950 border-b p-2 mx-6">your Invoice</h3>
                        <div className="total-box">
                            <div className="cart-items-box w-full p-3  ">
                                {state.map(item =>
                                    <div key={`${item.id}-${item.categories}`} className="flex bg-blue-900 text-white gap-1 my-3 p-1 rounded-full h-20">
                                        <img src={item.image} className="w-20 rounded-l-full" alt="" />
                                        <div className="content flex flex-col px-2 justify-center"><h3 className=" text-lg">{item.Producttitle}</h3>
                                            <span className="flex justify-between"> <h4 className="text-green-500 font-bold">{item.price}$</h4>
                                                <h4 className="text-white">x{item.quantity}</h4></span>
                                        </div>
                                    </div>)}
                            </div>
                            <span className="flex border-b border-b-blue-900 justify-between items-center">
                                <h3 className=" text-lg font-bold   flex  text-blue-900 p-3 "> total:  {total}$</h3>
                                <div className="btns flex gap-2">
                                    <button className="text-white bg-blue-900 h-fit py-1 px-2 rounded-sm" onClick={() => dispatch(clear())}>Clear Cart</button>
                                    <button className="text-white bg-blue-900 h-fit py-1 px-2 rounded-sm" onClick={() => dispatch(checkout())}>Checkout</button>

                                </div>

                            </span>
                        </div>

                    </div>
                </div>
            </div>
            <div className="w-full flex justify-center items-center bg-blue-950 text-white py-2">
<button className="font-bold text-lg" onClick={()=>navigate(-1)}>back</button>
</div>
        </div>
    )
}

export default ShoppingCartComponent
