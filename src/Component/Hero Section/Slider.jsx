import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useRef, useState } from 'react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css/navigation';
import 'swiper/css/pagination';

function Slider() {
    return (
        <>
            <Swiper

                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper rounded-lg "
            >
                <SwiperSlide>     <img
                    className="w-full h-[250px] lg:h-[350px]  object-cover"
                    src="./image-3.jpg"
                    alt="Slide 1"
                /></SwiperSlide>
                <SwiperSlide>   <img
                    className="w-full h-[250px] lg:h-[350px]  object-cover"
                    src="./image-4.jpg"
                    alt="Slide 1"
                /></SwiperSlide>
                 <SwiperSlide>   <img
                    className="w-full h-[250px] lg:h-[350px]  object-cover"
                    src="./image-5.jpg"
                    alt="Slide 1"
                /></SwiperSlide>
            </Swiper>
        </>
    )
}

export default Slider