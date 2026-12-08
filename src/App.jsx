import { Routes, Route, BrowserRouter } from "react-router";
import Pro from "./assets/home/pr";
import Arrival from "./assets/navpages/new_arrival";
import Nav from "./cpmonents/navbar";
import Selling from "./assets/navpages/best_sell";
import Find from "./assets/navpages/search";
import Cart from "./assets/home/cart";
// import useCart from "./assets/home/zust";

function App() {
  return (
    <>
    
      <Nav/>
      <Routes>
        <Route path="/" element={<Pro />} />
        <Route path="/New" element={<Arrival />} />
        <Route path="/Best" element={<Selling/>}/>
        <Route path="/search" element={<Find/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        
      </Routes>
    
    </>
  );
}
export default App;
