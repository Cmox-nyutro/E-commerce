import useCart from "./zust";
function Cart() {
  const cart = useCart((state) => state.cart);
  return (
    <>
      <h2 className="text-2xl font-bold mb-5">My Cart</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          className=" flex items-center gap-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 w-full max-w-3xl"
        >
          <img className="w-36 h-36 object-cover rounded-xl" src={item.img} />
          <h2 className="text-2xl font-bold text-gray-800">{item.name}</h2>
          <p className="text-gray-500 text-lg">quantity:{item.qt}</p>
          <p className="text-gray-500 text-lg">price: {item.price}</p>
          <button className="cursor-pointer"onClick={()=>dec(item.id)}>-1</button>
          <button className="cursor-pointer"onClick={()=>inc(item.id)}>+1</button>
          {/* <p className="text-gray-500 text-lg">Total ${item.price*item.qt}</p> */}
        </div>
      ))}
    </>
  );
}
export default Cart;
