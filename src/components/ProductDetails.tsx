import { useNavigate, useParams } from "react-router-dom"
import productData from "../shared/productData.json";
import { useDispatch, useSelector } from "react-redux";
import { addItem, decrease, increase, removeItem } from "../redux/cartSlice";
import { Trash } from "lucide-react";
const ProductDetails = () => {
    const { title, id } = useParams();
    const products = productData[title];
    const indexP = id - 1;
    const product = products[indexP]
    const dispatch = useDispatch();
    const selectedProduct = useSelector((state) => state.cart.selectedItems.find(item => item.id === product.id && item.categories === product.categories));
    const quantity = selectedProduct?.quantity || 0;
    const navigate = useNavigate();

    const { Producttitle, description, image, altdescription, price, categories, color, brand } = product;


    return (
        <div className="flex p-6">
            <div className="left w-1/2 p-4">
                <img src={image} className="w-100 h-150 mx-auto rounded-2xl" alt={altdescription} />
                
            </div>
            <div className="right w-1/2 py-10 px-4 flex bg-gray-100 rounded-xl mt-20 flex-col gap-5  mr-15">
                <span className="font-bold text-gray-600">{categories}</span>
                <h2 className="text-2xl ">{Producttitle}</h2>
                <div className=" items-end border-b  py-3 w-150 price-box flex justify-between">
                    <span className="text-green-700 font-bold">{price}$</span>
                    <span className="">Brand:{brand}</span>
                </div>
                <div className="details border-b pb-5">
                    <h3 className="text-lg font-bold  text-blue-500">Description:</h3>
                    <p className="text-justify text-black ">{description}</p>
                </div>
                <div className=" bg-blue-200 colorpalete flex rounded-xl my-4 items-center gap-3  p-6 ">
                    <h4 className="text-lg font-bold text-blue-600">Colors:</h4>
                    {color.map(scolor => <div className={`w-10 h-4`} style={{ background: scolor }}></div>)}

                </div>
                <div className="flex w-full px-4 py-1 gap-2 items-center">
                   <div className="left w-1/2 flex gap-2  items-center">
                     {quantity > 0 && <button className="bg-blue-950 px-2 py-1 h-8 flex justify-center items-center text-white " onClick={() => dispatch(removeItem(product))}><Trash size={20} /></button>}
                    {quantity > 1 && <button className="bg-blue-950 px-2 py-1 h-8 flex justify-center items-center text-white " onClick={() => dispatch(decrease(product))}>-</button>}
                    {quantity > 0 && <span className="text-blue-950">{quantity}</span>}
                    {quantity > 0 && <button className="bg-blue-950 px-2 py-1 h-8 flex justify-center items-center text-white " onClick={() => dispatch(increase(product))}>+</button>}
                    {quantity == 0 && <button className="bg-blue-950 px-2 py-1 h-8 flex justify-center items-center text-white " onClick={() => dispatch(addItem(product))}>Add To Cart</button>}
                   </div>
                   <div className="right w-1/2  ">
                    <button className="bg-blue-950 py-1 text-white w-full" onClick={()=>navigate(-1)}>Back</button>
                   </div>
                </div>

            
            </div>
        </div>
    )
}

export default ProductDetails
