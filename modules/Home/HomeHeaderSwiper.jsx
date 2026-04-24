"use client"
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade} from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HomeHeaderSwiper() {
    const data = [
        {
            id: 1,
            title: "BALI",
            desc: "Explore the beauty of nature",
            img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop&q=80",
        },
        {
            id: 2,
            title: "SWITZERLAND",
            desc: "Experience the magic of the Alps",
            img: "https://images.unsplash.com/photo-1530841344029-ec3ae0fa4cc4?w=1200&auto=format&fit=crop&q=80",
        },
        {
            id: 3,
            title: "INDONESIA",
            desc: "Island of gods and temples",
            img: "https://images.unsplash.com/photo-1476158085676-e67f57ed9ed7?w=1200&auto=format&fit=crop&q=80",
        },
    ];

    return (
        <section className="h-screen w-full bg-black overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                speed={1500}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                loop={true}
                className="h-full w-full"
            >
                {data.map((item) => (
                    <SwiperSlide
                        key={item.id}
                        className="relative w-full h-full bg-black"
                    >
                        <div className="absolute inset-0 w-full h-full">
                            <Image
                                src={item.img}
                                alt={item.title}
                                fill
                                priority
                                sizes="100vw"
                                className="w-full h-full object-cover opacity-60"
                            />
                            <div className="absolute inset-0 bg-black/40" />
                        </div>
                        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 text-white">
                            <h1 className="text-7xl md:text-9xl font-bold tracking-widest mb-4">
                                {item.title}
                            </h1>
                            <p className="text-xl md:text-2xl font-light tracking-widest mb-8">
                                {item.desc}
                            </p>
                            <button className="px-10 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300 rounded-full">
                                EXPLORE NOW
                            </button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}