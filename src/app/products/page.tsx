import React from 'react'
import SingleProduct from "@/app/_components/SingleProduct/SingleProduct"
import { getAllproduct } from "@/api/allproducts.api"
import { Product } from "@/types/product.type"




export default async function Products() {

  
   const data = await  getAllproduct()


  return (
    <>

<div className="container w-[80%] mx-auto">
    <div className="flex flex-wrap">
         {data.map((prod : Product)=>{
return <SingleProduct key={prod.id} Product={prod} />

    })}

    </div>

</div>


    
    </>

  )
}