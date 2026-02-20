"use server";
import { checkoutSchemaType } from "@/schema/checkout.schema";import { getMyToken } from '@/Utilities/getMyToken'

export async function CheckoutCash(cardId : string  ,formValues : checkoutSchemaType) {
  try {
    const token = await getMyToken();
  if (!token) throw new Error("you should logged in first");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cardId}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
        shippingAddress: formValues,
      }),
  });
  
  const payload = await res.json();
  return payload;
  
  } catch (error) {
    console.log(error);
    
  }
}