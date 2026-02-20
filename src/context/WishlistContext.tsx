"use client";

import { getUserWishlist } from "@/WishlistActions/getUserWishlist.action"
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";


type WishlistItem = {
  _id: string;
};

type GetUserWishlistResponse = {
  status: "success" | "error";
  data: WishlistItem[];
};

type WishlistContextType = {
  noOfWishlistItems: number;
  setNoOfWishlistItems: Dispatch<SetStateAction<number>>;
};

type WishlistProviderProps = {
  children: ReactNode;
};


export const WishlistContext =
  createContext<WishlistContextType | null>(null);


export function WishlistProvider({
  children,
}: WishlistProviderProps) {
  const [noOfWishlistItems, setNoOfWishlistItems] =
    useState<number>(0);

  async function getLoggedUserWishlist() {
    try {
      const res: GetUserWishlistResponse =
        await getUserWishlist();

      console.log(res.data);

      if (res.status === "success") {
        setNoOfWishlistItems(res.data.length);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    function fetchData() {
      getLoggedUserWishlist();
    }   
    fetchData();
  }, []);

  return (
    <WishlistContext.Provider
      value={{ noOfWishlistItems, setNoOfWishlistItems }}
    >
      {children}
    </WishlistContext.Provider>
  );
}