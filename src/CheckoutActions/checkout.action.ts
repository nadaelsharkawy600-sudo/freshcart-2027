"use server";
import { checkoutSchemaType } from './../schema/checkout.schema';
import { getMyToken } from '@/Utilities/getMyToken'

export async function CheckPayment(cardId : string ,formValues : checkoutSchemaType) {
  try {
    const token = await getMyToken();
    const url =process.env.NEXT_URL
  if (!token) throw new Error("you should logged in first to complete payment");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cardId}?url=${url}`, {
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