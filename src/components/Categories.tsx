import { useContext } from "react"
import CategoryCart from "./CategoryCart";
import { SetCategoryContext } from "../contexts/SetCategoryContextProvider";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const navigate=useNavigate();
  const data = useContext(SetCategoryContext);
  const categorys = data.categoryInfo;



  return (
    <div className="flex flex-wrap justify-around">
      {categorys.map(category => <CategoryCart key={category.id} categoryData={category} />)}
      <div className="w-full flex justify-center items-center bg-blue-950 text-white py-2">
<button className="font-bold text-lg" onClick={()=>navigate(-1)}>back</button>
</div>
    </div>
  )
}

export default Categories
