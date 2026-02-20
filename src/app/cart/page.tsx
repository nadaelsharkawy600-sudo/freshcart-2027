"use client" ;
import { getUserCart } from '@/CartActions/getUserCart.action';
import { removeCart } from '@/CartActions/removeCart.action';
import { removeCartItem } from '@/CartActions/removeCartitem.action';
import { updateCartItem } from '@/CartActions/updateCartitem.action';
import { Button } from '@/components/ui/button';
import { CartContext } from '@/context/CartContext';
import { ProductCartType } from '@/types/cart.type';
import Image from 'next/image';
import Link from 'next/link';
import { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner';

export default  function Cart() {

  const [isLoading, setIsLoading] = useState(true)
  const [,setUpdateingFlag] = useState(false)
  const [products, setProducts] = useState([])
  const totalPrice = products.reduce((acc: number, product: ProductCartType) => {
  return acc + product.price * product.count;
}, 0);

  const [, setDisableBtn] = useState(false)
  const [currentId,setCurrentId] = useState('')
  const [cartId,setCartId] = useState('')
  const [disableUpdateBtn,setDisableUpdateBtn] = useState(false)
  const [disableFlag , setDisableFlag] = useState(false)
  const [updateLoading,setUpdateLoading] = useState(false)
  const {numberOfItems , setNumberOfItems } = useContext(CartContext)!
  



   async function getUserCartProduct(){
    const res =  await  getUserCart()
    setCartId(res.cartId);
    if(res.status == "success" ) {
      setProducts(res?.data?.products || []); 
       setIsLoading(false)

    }else{
     setIsLoading(false)
  }

  }
   
  async function removeProductFromCart(id:string){

    setDisableFlag(true)
     setDisableBtn(true)
     setDisableUpdateBtn(true)
     




     const res = await removeCartItem(id)
     console.log(res);

     try {
       if(res.status == "success"){
      toast.success("product is remove successfully" , {
        duration : 2000 ,
        position : "top-center"
      })
      setProducts(res.data.products)
      setDisableFlag(false)
      setDisableUpdateBtn(false)
      getUserCartProduct()

      let sum = 0 
      res.data.products.forEach((product : ProductCartType)=>{
        sum+= product.count
      })

       setNumberOfItems(sum);
       

     }else{
      toast.error("product is not deleted " , {
        duration : 2000 ,
        position : "top-center"
      })
        setDisableFlag(false)
         setDisableBtn(false)
               setDisableUpdateBtn(false)

     }
    } catch (error) {
      console.log(error);
      
    }
     

   }
   
   async function updateCartProducte(id:string , count:string , sign : string){
    setDisableUpdateBtn(true)
    setCurrentId(id)
    setDisableBtn(true)
    setUpdateLoading(true)
     setDisableBtn(true)
     setUpdateingFlag(true)


    const res = await updateCartItem( id , count)
    console.log(res);

    if(res.status == "success"){
      toast.success("product Qtn updated" , {
        duration : 2000 ,
        position : "top-center"
      })
      setDisableBtn(false)
      setProducts(res.data.products)
      setUpdateLoading(false)
      setDisableUpdateBtn(false)
      getUserCartProduct()

      if(sign == "+"){
        setNumberOfItems(numberOfItems + 1)
      }else if (sign == "-"){

       setNumberOfItems(numberOfItems - 1)

      }


    }else{
       toast.error("product Qtn can not be updated" , {
        duration : 2000 ,
        position : "top-center"
      })
          setUpdateLoading(true)
          setDisableUpdateBtn(false)
          setDisableBtn(false)
    }

   }

   async function removeUserCart(){
   const res = await removeCart()
   console.log(res);
   if(res.message == "success"){
    setProducts([])
   }
   }
  


  useEffect(()=>{

    function flag(){
      getUserCartProduct()
    }
     flag()
  },[])


   
  return <>
  {isLoading ? <h1 className='text-2xl text-emerald-600 font-bold text-center'>loading....</h1> : 
   products.length > 0 ? 

  <div className="w-3/4 mx-auto">
    <Button className='bg-emerald-500 text-white my-6 block ms-auto' onClick={()=>removeUserCart()}>clear Cart</Button>

    <h2 className='text-2xl text-emerald-600 font-semibold text-center mb-3'>Total Price : {totalPrice} </h2>

  <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
    <table className="w-full text-sm text-left rtl:text-right text-body">
      <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
        <tr>
          <th scope="col" className="px-16 py-3">
            <span className="sr-only">Image</span>
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Product
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Qty
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Price
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        
        {products?.map((product : ProductCartType)=>{
          return <tr key={product.product.id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">

          <td className="p-4">
            <Image width={500} height={500} src={product.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="Apple Watch" />
          </td>
          <td className="px-6 py-4 font-semibold text-heading">
           {product.product.title}
          </td>
          <td className="px-6 py-4">
            <form className="max-w-xs mx-auto">
              <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
              <div className="relative flex items-center">
                <button disabled={disableUpdateBtn} onClick={()=>updateCartProducte(product.product.id ,`${product.count - 1}` , "-" )} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className=" disabled:bg-slate-600  disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                  <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
                </button>
                {currentId == product.product.id ? updateLoading ? <i className='fas fa-spinner fa-span'></i> : <span className='mx-2'>{product.count}</span>
                : <span className='mx-2'>{product.count}</span>}
                <button disabled={disableUpdateBtn} onClick={()=>updateCartProducte(product.product.id ,`${product.count + 1}`,"+" )} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className=" disabled:bg-slate-600  disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                  <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
                </button>
              </div>
            </form>
          </td>
          <td className="px-6 py-4 font-semibold text-heading">
          {product.price * product.count} EGP
          </td>
          <td className="px-6 py-4">
            <button  disabled={disableFlag}className=" disabled:bg-slate-800 disabled:text-white p-2 rounded-lg font-medium text-red-600 hover:underline cursor-pointer" onClick={()=>removeProductFromCart(product.product.id)}>Remove</button>
          </td>
        </tr>
        })}

      </tbody>
    </table>
  </div>
   <Button className=' bg-emerald-500 text-white my-6 block ms-auto cursor-pointer'>
    <Link href={`/checkout/${cartId}`}>checkout</Link>
    </Button>
</div> : <h1 className='text-2xl text-emerald-600 font-bold text-center'>No products in your cart </h1> }
  


  </>
}

