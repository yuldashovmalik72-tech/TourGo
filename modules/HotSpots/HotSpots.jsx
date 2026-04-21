import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import HotSpotsSlider from './HotSpotsSlider';
import Link from 'next/link';

export default async function HotSpots() {
  try {
    const res = await fetch("https://69e66657ce4e908a155f7a14.mockapi.io/TourGo", {
      next: { revalidate: 3600 } 
    });

    if (!res.ok) return null;

    const data = await res.json();
    // Faqat birinchi 5 ta manzilni sliderga uzatamiz
    const spots = data.slice(0, 5); 

    return (
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
                Top <span className="text-emerald-500">Manzillar</span>
              </h2>
              <p className="text-zinc-500 mt-2">Siz ko'rishingiz shart bo'lgan ajoyib joylar</p>
            </div>
            
            <Link 
              href="/hotspots" 
              className="group flex items-center gap-2 text-zinc-400 hover:text-emerald-500 font-bold transition-all text-sm"
            >
              BARCHASINI KO'RISH 
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <HotSpotsSlider spots={spots} />
        </div>
      </section>
    );
  } catch (error) {
    console.error("API Fetch xatosi:", error);
    return null;
  }
}