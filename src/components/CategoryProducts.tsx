import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { SetCategoryContext } from "../contexts/SetCategoryContextProvider";
import ProductCart from "./ProductCart";


const CategoryProducts = () => {
  const navigate=useNavigate();
    const {title}=useParams();
    const products=useContext(SetCategoryContext);
    const filteredProducts = products[title];
    
    
  return (
    <div className="flex flex-wrap justify-evenly">
      {filteredProducts?.map(product => (
  <ProductCart key={product.id} productData={product} />
))}
<div className="w-full flex justify-center items-center bg-blue-950 text-white py-2">
<button className="font-bold text-lg" onClick={()=>navigate(-1)}>back</button>
</div>
    </div>
  )
}

export default CategoryProducts
