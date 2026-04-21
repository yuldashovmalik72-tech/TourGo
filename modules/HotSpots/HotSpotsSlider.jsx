"use client";
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import Link from 'next/link';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight, FaMapMarkerAlt } from 'react-icons/fa';

// Swiper stillari
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function HotSpotsSlider({ spots }) {
  // Faqat 5 ta manzil bilan ishlashni kafolatlaymiz
  const topSpots = spots?.slice(0, 5) || [];

  return (
    <div className="relative px-4 md:px-14 group">
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        // Loop faqat 3 tadan ko'p element bo'lsa ishlasin (xatoliklarni oldini olish uchun)
        loop={topSpots.length > 2}
        navigation={{
          nextEl: '.hs-next',
          prevEl: '.hs-prev',
        }}
        pagination={{
          clickable: true,
          el: '.hs-pagination',
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        // Media play() xatosini oldini olish uchun onInit hook'dan foydalanamiz
        onInit={(swiper) => {
          // Swiper tayyor bo'lganda navigatsiyani bog'laymiz
          swiper.params.navigation.prevEl = '.hs-prev';
          swiper.params.navigation.nextEl = '.hs-next';
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        className="py-10"
      >
        {topSpots.map((spot) => (
          <SwiperSlide key={spot.id}>
            <Link 
              href={`/tour/${spot.id}`} 
              className="block bg-zinc-900/40 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-emerald-500/40 transition-all h-full group/card shadow-xl"
            >
              <div className="relative h-72 w-full">
                <Image 
                  src={spot.img} 
                  alt={spot.title}
                  fill
                  className="object-cover group-hover/card:scale-110 transition-transform duration-1000"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                    <FaMapMarkerAlt />
                    {spot.country}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white leading-tight drop-shadow-lg">
                    {spot.title}
                  </h3>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Chap tugma */}
      <button className="hs-prev absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-zinc-900/60 hover:bg-emerald-600 border border-white/10 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md cursor-pointer disabled:opacity-30">
        <FaChevronLeft size={18} />
      </button>

      {/* O'ng tugma */}
      <button className="hs-next absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-zinc-900/60 hover:bg-emerald-600 border border-white/10 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md cursor-pointer disabled:opacity-30">
        <FaChevronRight size={18} />
      </button>

      {/* Pagination (Pastki nuqtalar) */}
      <div className="hs-pagination flex justify-center gap-2 mt-6" />

      {/* Custom Styles */}
      <style jsx global>{`
        .hs-pagination .swiper-pagination-bullet {
          background: #27272a !important;
          opacity: 1 !important;
          width: 8px;
          height: 8px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hs-pagination .swiper-pagination-bullet-active {
          background: #10b981 !important;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}