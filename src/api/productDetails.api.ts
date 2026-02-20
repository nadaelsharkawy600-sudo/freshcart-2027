export async function getProductDetails(id: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      { cache: "no-store" }
    );

    const result = await res.json();

    console.log("FULL RESULT:", result);

    return result.data || result; 

  } catch (error) {
    console.log(error);
    return null;
  }
}
