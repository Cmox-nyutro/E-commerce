// import { Link } from "react-router"
import cate from "./shopcategory"
import useCart from "./zust";


// import { Link } from "react-router"
function Pro(){
    const addToCard = useCart((state)=>state.addToCard);
    return(
        <>
           
        <div className="grid grid-cols-3 gap-5 text-sm font-medium p-4 ">

        {cate.map((item)=>(
                
            <div key={item.id} className="border shadow-lg hover:shadow-xl transition-shadow border-gray-300 ">
                <img className=" w-full h-30 object-cover "src={item.img} alt=""/>
                
                <span className=" text-xl font-bold p-3">{item.name}</span>
                <span className=" text-xl font-bold p-3">{item.price}</span>
                {/* <span >{item.qt}</span> */}
                <button onClick={()=>addToCard(item)} className="border shadow-lg  transition-shadow border-gray-300 p-2 h-9 cursor-pointer">AddToCart</button>
               
                {/* <p className="bg-white shadow-lg rounded-xl overflow-hidden">{item.id}</p> */}
                {/* <span>{item.id===(id===4)?<hr/>:<></>}</span> */}
               
                
            </div>
            
            
        ))}
        </div>
        </>
    )
}
export default Pro