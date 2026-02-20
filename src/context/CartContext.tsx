"use client";
import { getUserCart } from "@/CartActions/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";


type CartContextType = {
  numberOfItems: number;
  setNumberOfItems: React.Dispatch<React.SetStateAction<number>>;
};


export const CartContext = createContext<CartContextType>({
  numberOfItems: 0,
  setNumberOfItems: () => {},
});


type CartContextProviderProps = {
  children: ReactNode;
};


export function CartContextProvider({ children }: CartContextProviderProps) {

  const [numberOfItems, setNumberOfItems] = useState<number>(0);

  async function getLoggedUserCart() {
    try {
      const res = await getUserCart();

     if (res.status == "success") {

  let sum = 0;

  res.data.products.forEach((product: { count: number }) => {
    sum += product.count;
  });

  setNumberOfItems(sum);
}


    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
   function flag(){
     getLoggedUserCart();
   }
   flag()
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItems, setNumberOfItems }}>
      {children}
    </CartContext.Provider>
  );
}
