import { create } from "zustand";
// import cate from "./shopcategory"
const useCart = create((search) => ({
  cart: [],
  addToCard: (item) =>
    search((state) => {
      const find = state.cart.find((cate) => cate.id === item.id);
      if (find) {
        const update = state.cart.find.map((cate) =>
          cate.id === item.id ? { ...cate, qt: cate.qt + 1 } : cate,
        );
        return { cart: update };
      }
      return { cart: [...state.cart, { ...item, qt: 1 }] };
    }),
    inc : (id)=>
      search((state)=>({
        cart : state.cart.map((cate)=>cate.id===id ?{...cate,qt:cate.qt+1}:cate),
      })),
      dec : (id)=>
        search((state)=>({
          cart:state.cart.map((cate)=>cate.id===id ? {...cate , qt :Math.max(1,cate.qt-1)
          }:cate)
        }))
}));
export default useCart;
