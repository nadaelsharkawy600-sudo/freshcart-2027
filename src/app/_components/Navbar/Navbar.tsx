"use client";
import { CartContext } from "@/context/CartContext";
import { signOut, useSession } from "next-auth/react" ;
import Link  from 'next/link' ;
import { useContext } from "react";


export default function Navbar() {

   const { numberOfItems  } = useContext(CartContext)!

   const { data: session, status } = useSession()

   console.log(session?.user.name);
   console.log(status);

  function logOut(){

    signOut({
      callbackUrl : "/login"
    })
  }
   
   

  return <>
  
  <nav className='bg-emerald-600 text-white'>
    <div className ="container w-full lg:w-[80%] mx-auto p-2 flex flex-col lg:flex-row justify-between items-center ">
        <div className="left"> 
            <ul className='flex gap-2 lg:gap-6 items-center'>
                <li className=' text-lg lg:text-2xl'><Link href="/"><i className="fa-solid fa-cart-arrow-down"></i>Fresh cart</Link></li>
                <li><Link href="/">Home</Link></li>
             {session &&  <li><Link className="relative" href="/cart">cart
              {numberOfItems > 0 && <span className="absolute top-[-10px] end-[-10px] flex justify-center 
              items-center  bg-white text-black rounded-lg size-5" >{numberOfItems}</span>}
              </Link></li> }
                <li><Link href="/products">products</Link></li>
                <li><Link href="/categories">categories</Link></li>
                <li><Link href="/brands">Brands</Link></li>
            </ul>
        </div>
        <div className="right">
          <ul className='flex gap-2'>
            {!session ? <>
            
            <li><i className="fa-brands fa-facebook-f"></i></li>
            <li><i className="fa-brands fa-twitter"></i></li>
            <li><i className="fa-brands fa-youtube"></i></li>
            <li><i className="fa-brands fa-instagram"></i></li>
            <li><i className="fa-brands fa-linkedin"></i></li>
            <li><Link href="/login">login</Link></li>
            <li><Link href="/register">Register</Link></li>
            </> : <>
            <li onClick={logOut} className="cursor-pointer">signout</li>
            <li>Hello , {session?.user.name}</li>
            
            </>}
          
          </ul>
        </div>

    </div>
  </nav>
  
  </>
}