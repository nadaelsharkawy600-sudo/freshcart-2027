
import { getAllproduct } from '@/api/allproducts.api'
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct'
import { Product } from '@/types/product.type'

export default async function AllProducts() {

  const data = await getAllproduct();

    // console.log(x);
    

  return (
    <>
      
   <div className="container w-[80%] mx-auto my-12">
    <div className='flex flex-wrap'>
         {data.map((prod : Product) => {
    return <SingleProduct Product={prod} key={prod.id}/>
   })}

    </div>
   </div>
    </>
  )
}