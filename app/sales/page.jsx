import React from 'react';
import SalesSwiper from '@/modules/Sales/SalesSwiper';
import SpotCard from '@/modules/Sales/SpotCard';

export default async function Page() {
  // Ma'lumotlarni fetch qilish
  const res = await fetch("https://69e66657ce4e908a155f7a14.mockapi.io/TourGo", {
    cache: 'no-store'
  });

  if (!res.ok) {
    return (
      <div className="bg-[#0d1a12] min-h-screen flex items-center justify-center">
        <h3 className="text-white text-2xl font-light tracking-widest">
          MA'LUMOT TOPILMADI YOKI XATOLIK YUZ BERDI
        </h3>
      </div>
    );
  }

  const data = await res.json();

  const countries = [...new Set(
    data.map((item) => item.country.replace(/[''`]/g, "'"))
  )];

  return (
    <div className='bg-[#0d1a12] flex flex-col gap-20 pb-20'>
      {/* Yuqori qismdagi animatsiyali swiper */}
      <SalesSwiper />

      {/* Davlatlar bo'yicha turlar ro'yxati */}
      <div className="flex flex-col gap-24 px-4 md:px-16">
        {data && countries.map((country) => {
          const filteredTours = data.filter(
            (item) => item.country.replace(/[''`]/g, "'") === country
          );

          // Agar ushbu davlatga tegishli tur bo'lsa, uni ko'rsatamiz
          if (filteredTours.length > 0) {
            return (
              <SpotCard
                key={country}
                data={filteredTours}
                country={country}
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}