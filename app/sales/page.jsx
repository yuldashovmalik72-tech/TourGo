import React from 'react'
import SalesSwiper from '@/modules/Sales/SalesSwiper'
import SpotCard from '@/modules/Sales/SpotCard';

export default async function Page() {

  const res = await fetch("https://69e66657ce4e908a155f7a14.mockapi.io/TourGo", {
    cache: 'no-store'
  });

  if (!res.ok) {
    return <h3 className="text-white text-center">Ma'lumot topilmadi yoki xatolik yuz berdi</h3>;
  }

  const data = await res.json();

  return (
    <div className='bg-[#0d1a12] flex flex-col gap-32 py-10'>
      <SalesSwiper />
      <div className="flex flex-col gap-28 px-16">
        {data && (
          <>
            <SpotCard data={data.filter((item) => item.country === "Turkiya")} country="Turkey" />
            <SpotCard data={data.filter((item) => item.country === "Yaponiya")} country="Japan" />
            <SpotCard data={data.filter((item) => item.country === "Fransiya")} country="France" />
            <SpotCard data={data.filter((item) => item.country === "Italiya")} country="Italy" />
          </>
        )}
      </div>
    </div>
  )
}