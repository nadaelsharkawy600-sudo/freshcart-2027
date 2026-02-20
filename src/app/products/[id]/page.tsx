import React from "react";
import Image from "next/image";
import { getProductDetails } from "@/api/productDetails.api";
import type { Product } from "@/types/product.type";
import { getRelatedProducts } from "@/Related/RelatedProducts";
import WishlistBtnDetails from "@/app/_components/AddBtn/wishlistBtnDetails";
import CartBtnDetails from "@/app/_components/AddBtn/CartBtnDetails";
import ProductCard from "@/app/_components/ProductCart/ProductCard";
import { Star } from "lucide-react";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;  

    console.log("ID:", id);

  const data = await getProductDetails(id);

  if (!data) return <h1>no products details here</h1>;

const res = await getRelatedProducts(data.category?._id);
  return (
    <>
      <div className="container mx-auto py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-400">
              <Image width={500} height={500}
                src={data.imageCover}
                alt={data.title}
                className="w-full h-180 object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {data.images.slice(0, 3).map((img: string, index: number) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-lg overflow-hidden aspect-square border border-gray-400"
                >
                  <Image width={500} height={500}
                    src={img}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-5xl font-bold mb-3">{data.title}</h2>

              <div className="flex items-center gap-5">
                {data.priceAfterDiscount &&
                data.priceAfterDiscount < data.price ? (
                  <>
                    <span className="text-gray-400 line-through text-xl">
                      {data.price.toFixed(1)} EGP
                    </span>
                    <span className="text-red-600 font-bold text-3xl">
                      {data.priceAfterDiscount.toFixed(1)} EGP
                    </span>
                  </>
                ) : (
                  <span className="text-gray-900 font-bold text-3xl">
                    {data.price.toFixed(1)} EGP
                  </span>
                )}
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {data.description}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 items-center">
              <div className="w-full">
                <CartBtnDetails id={data.id} />
              </div>
              <WishlistBtnDetails id={data.id} />
            </div>

            {/* Characteristics */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="mb-3 font-bold">Characteristics</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Brand</span>
                  <span className="font-medium">{data.brand.name}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Collection</span>
                  <span className="font-medium">2023</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Item no.</span>
                  <span className="font-medium">{data.quantity}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Ratings</span>

                  <div className="flex items-center">
                    {[0, 1, 2, 3, 4].map((star) => {
                      const filled =
                        star < Math.round(data.ratingsAverage);

                      return (
                        <Star
                          key={star}
                          className={`size-5 ${
                            filled
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-400"
                          }`}
                        />
                      );
                    })}
                    <p className="font-medium ms-1">
                      ({data.ratingsAverage.toFixed(1)})
                    </p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Care recommendations
                  </span>
                  <span className="font-medium">Machine wash</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="min-h-screen p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 container w-[80%] mx-auto">
          <h1 className="col-span-full text-3xl font-bold">
            Related Products
          </h1>

          {res.map((prod: Product) => (
            <ProductCard prod={prod} key={prod.id} />
          ))}
        </div>
      </div>
    </>
  );
}
