"use server";
import { getMyToken } from "@/Utilities/getMyToken";

 export async function addToCart(id:string){

    const token = await getMyToken()

    if(!token) throw new Error ("you shold logged in first")

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart" , {
            method : "POST" ,
            headers : {
                token ,
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                productId : id
            })
        })

        const payload = await res.json()
        return payload
}