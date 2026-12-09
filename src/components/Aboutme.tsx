import "../styles/AboutMe.css";
import aboutme from "../shared/Me.json";
import { useNavigate } from "react-router-dom";
const Aboutme = () => {
const navigate=useNavigate()  ;  
  return (
    <div >
      <div className="about-container flex justify-start w-full h-100">
<div className="lef w-1/2 p-5 ">
<h1 className="text-6xl my-2 text-blue-950 font-bold">{aboutme["title"]}</h1>
<p className="text-justify leading-7 " >{aboutme["description"]}</p>
<div className="socials flex justify-around my-5">
{aboutme["socials"].map(item=> <div className="flex gap-1 py-1 hover:bg-blue-200 bg-blue-100  shadow items-center
 justify-center w-35 rounded-lg " key={item.id}>
    <img src={item.sociallogo} className="w-10" alt="" />
    <a href={item.sociallink}>{item.socialname}</a>
</div>) }    
</div>

</div>
      </div>
<div className="flex bg-amber-50 shadow-2xl   w-9/10   my-5 mx-auto rounded-lg p-5 flex-col">
    
    <span className="flex items-center gap-2">
    <img src="/src/images/CODEicon.png" alt="" className="w-12" />
  <h2 className="text-blue-950 text-3xl font-bold"> 
    My Skills</h2>
    </span>
    <div className="flex justify-between w-full  flex-wrap ">
      
    {aboutme["skills"].map(item=> <div className=" flex items-center gap-2 rounded-lg shadow-xl hover:bg-blue-100 h-18 px-3 py-1 " key={item.id}>
      <img src={item.logo} alt="" className="w-13" />
      <h5 className="text-blue-950 font-bold"> {item.skilname}</h5>
    </div>)}
    </div>
</div>
<div className="w-full flex justify-center items-center bg-blue-950 text-white py-2">
<button className="font-bold text-lg" onClick={()=>navigate(-1)}>back</button>
</div>
    </div>
  )
}

export default Aboutme
