"use client";
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import Link from 'next/link';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

export default function SalesSlider({ sales }) {
  if (!sales || sales.length === 0) return null;
  
  // Faqat 5 ta element bilan ishlashni kafolatlaymiz
  const topSales = sales.slice(0, 5);

  return (
    <div className="relative px-4 md:px-14 group">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        loop={topSales.length > 2}
        slidesPerView={1}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: false,
        }}
        navigation={{
          nextEl: '.next-btn',
          prevEl: '.prev-btn',
        }}
        pagination={{
          clickable: true,
          el: '.custom-pagination',
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="py-10"
      >
        {topSales.map((tour) => {
          const discountPrice = tour.price - (tour.price * (tour.sale / 100));
          return (
            <SwiperSlide key={tour.id}>
              <Link 
                href={`/tour/${tour.id}`} 
                className="block bg-zinc-900/90 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-red-600/50 transition-all h-full shadow-2xl group/card"
              >
                <div className="relative h-[400px] w-full">
                  <Image 
                    src={tour.img} 
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover/card:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  <div className="absolute top-6 right-6 bg-red-600 text-white font-black px-4 py-1.5 rounded-2xl text-sm shadow-lg z-10">
                    -{tour.sale}%
                  </div>

                  <div className="absolute bottom-10 left-8 right-8 z-10">
                    <span className="text-red-500 text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
                      {tour.country}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                      {tour.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-black text-white">${discountPrice.toLocaleString()}</span>
                      <span className="text-lg text-zinc-400 line-through opacity-50">${tour.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Navigatsiya tugmalari */}
      <button className="prev-btn absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-zinc-900/50 hover:bg-red-600 border border-white/10 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md cursor-pointer disabled:opacity-0">
        <FaChevronLeft size={20} />
      </button>

      <button className="next-btn absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-zinc-900/50 hover:bg-red-600 border border-white/10 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md cursor-pointer disabled:opacity-0">
        <FaChevronRight size={20} />
      </button>

      {/* Pagination */}
      <div className="custom-pagination flex justify-center gap-3 mt-4" />

      <style jsx global>{`
        .custom-pagination .swiper-pagination-bullet {
          background: #27272a !important;
          opacity: 1 !important;
          width: 8px;
          height: 8px;
          transition: all 0.3s;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background: #dc2626 !important;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}