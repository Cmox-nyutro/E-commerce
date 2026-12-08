// import {router,route} from react-router
import { useState } from "react";
// import Arrival from "../assets/navpages/new_arrival";
import { Link, Navigate } from "react-router";
import { Search } from "lucide-react"



function Nav() {
    const [menu ,setMenu] = useState("")

    return (
      
      <div className="flex justify-between items-center p-2 border border-xl rounded-md bg-[#1F2937] h-12">
      <div className="flex items-center gap-2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRre3MKhbB2IVfHQzGJymycafeeR3oUvU1kfXXGyWcvtrOBEubL-Vf1brEm&s=10"
          className="h-12 w-12"
          />
        <h3>Shopify</h3>
      </div>

      <div className="flex gap-5 text-sm font-serif font-semibold  ">
        <Link onClick={()=>setMenu("home")}to="/">Home{menu==="home"?<hr/>:<></>}</Link>
        <Link onClick={()=>setMenu("New Arrivals")}to="/New">New Arrivals{menu==="New Arrivals"?<hr/>:<></>}</Link>
        <Link onClick={()=>setMenu("Best Selling ")}to="/Best">Best Sellings {menu==="Best Selling"?<hr/>:<></>}</Link>
        <Link onClick={()=>setMenu("Offers")}to="/Offer">Offers{menu==="Offers"?<hr/>:<></>}</Link>
           
        {/* <Link onClick={()=>setMenu("Login")}to="/Login">Login{menu==="Login"?<hr/>:<></>}</Link> */}
      </div>

     <Link className="border px-3 py-1 rounded-full p-2"to="/log"><button>Login</button></Link>
    
      <Link to="/serach"> <Search size={20}/></Link>

     <Link to="/Cart">
      <img  src="https://static.vecteezy.com/system/resources/previews/019/787/018/non_2x/shopping-cart-icon-shopping-basket-on-transparent-background-free-png.png"
        className="h-6 w-10"/>
        </Link>
  
      
    </div>
      
  );
}

export default Nav;
