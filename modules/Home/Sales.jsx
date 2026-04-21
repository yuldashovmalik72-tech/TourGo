import React from 'react';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import SalesSlider from '../Sales/SalesSlider';


export default async function Sales() {
  const res = await fetch("https://69e66657ce4e908a155f7a14.mockapi.io/TourGo", {
    next: { revalidate: 60 } 
  });

  if (!res.ok) return null;

  const data = await res.json();
  const sales = data.filter(item => item.sale > 0);

  if (sales.length === 0) return null;

  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter italic leading-none">
              Qaynoq <span className="text-red-600">Takliflar</span>
            </h2>
            <p className="text-zinc-500 mt-4 text-lg max-w-md">
              Faqatgina bizning top-5 ta eng yuqori chegirmali sayohatlarimiz. Unutib qo'ymang, joylar cheklangan!
            </p>
          </div>
          
          <Link 
            href="/sales" 
            className="group flex items-center gap-3 bg-white/5 hover:bg-red-600 px-8 py-4 rounded-2xl text-white font-bold transition-all border border-white/10 hover:border-red-600 shadow-xl"
          >
            BARCHASINI KO'RISH 
            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Slider komponentiga hamma ma'lumotni beramiz, u o'zi 5 tasini ajratib oladi */}
        <SalesSlider sales={sales} />

      </div>
    </section>
  );
}