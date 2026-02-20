"use client"; 
import Image from 'next/image';
import 'swiper/css';
import "swiper/css/autoplay";
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
type Category = {
  _id: string;
  name: string;
  image: string;
};


export default function CategoriesSwipper({ Categories } : {Categories : Category[]}) {
  return (
    <>
    
   <div className="container w-[80%] mx-auto">
     <Swiper
      spaceBetween={0}
      slidesPerView={7}
      modules={[Autoplay]}
      autoplay = {{delay : 600 }}
        breakpoints={{
        640: {
            slidesPerView: 2
        },
        768: {
            slidesPerView: 4
        },
        1024: {
            slidesPerView: 5
        }

    }}
      

      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >

       {Categories?.map((categ : Category) =>{
        return  <SwiperSlide key={categ._id}>

         <Image width={600} height={600} src={categ.image} className='w-full h-[150px] object-cover'alt={categ.name} />
        <p className='text-center font-semibold'>{categ.name}</p>
        </SwiperSlide>
       })}     
    </Swiper>
   </div>
    </>
  )
}