
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import Link from "next/link";
import { Product } from "@/types/product.type";
import AddBtn from "@/app/_components/AddBtn/AddBtn";


export default function SingleProduct({Product} : {Product : Product}) {
    console.log(Product);
    ;
  return (
    <>
    <div className=' w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5'>
            <div className='p-2'>
                     <Card className="p-2">
  <CardHeader>
    <Link href={`/products/${Product.id}`}>
    <Image
  src={Product.imageCover}
  alt={Product.title}
  width={300}
  height={300}
  className="w-full h-auto"
/>
    </Link>

    <CardDescription className="text-emerald-600 font-semibold">
      {Product.category.name}
    </CardDescription>
  </CardHeader>

  <CardContent>
    <p className="text-bold text-xl line-clamp-1">{Product.title}</p>
  </CardContent>

  <CardFooter>
    <div className="flex justify-between w-full">
      <span>{Product.price}EGP</span>
      <span><i className="fa fa-star text-yellow-400"></i>
      </span>
    </div>
  </CardFooter>
    <AddBtn id={Product.id}/>
   </Card>


            </div>
            
        </div>
    </>
  )
}