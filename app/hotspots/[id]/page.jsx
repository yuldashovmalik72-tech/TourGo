import React from 'react';
import { FaCalendarAlt, FaRegClock, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

// Metadata yaratish
export async function generateMetadata({ params }) {
    const { id } = await params; // Next.js 15 da await shart
    const tour = await getTourData(id);
    return {
        title: tour ? `${tour.title} - TourGo Sayohati` : "Sayohat tafsilotlari",
        description: tour?.about?.slice(0, 160) || "Sayohat haqida batafsil ma'lumot",
    };
}

// Ma'lumotni alohida funksiyada olish
async function getTourData(id) {
    try {
        const res = await fetch(`https://69e66657ce4e908a155f7a14.mockapi.io/TourGo/${id}`, {
            next: { revalidate: 3600 }
        });
        if (!res.ok) return null;
        return await res.json();
    } catch (error) {
        console.error("API Error:", error);
        return null;
    }
}

export default async function TourDetailsPage({ params }) {
    const { id } = await params; // Muhim: Dinamik routerda params await qilinadi
    const tour = await getTourData(id);

    if (!tour) {
        return (
            <div className="h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
                <h1 className="text-[#10b981] text-2xl font-bold">Ma'lumot topilmadi</h1>
                <Link href="/hotspots" className="text-white bg-white/10 px-6 py-2 rounded-full hover:bg-[#10b981] transition-all">
                    Orqaga qaytish
                </Link>
            </div>
        );
    }

    // Narxni hisoblash
    const finalPrice = tour.sale > 0 
        ? tour.price - (tour.price * (tour.sale / 100)) 
        : tour.price;

    return (
        <div className="bg-[#0a0a0a] min-h-screen text-slate-300 pb-20">
            {/* Hero Section */}
            <div className="relative h-[65vh] w-full overflow-hidden">
                <Image 
                    src={tour.img} 
                    alt={tour.title}
                    fill 
                    priority 
                    sizes="100vw"
                    className="object-cover"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
                
                <Link href="/hotspots" className="absolute top-10 left-6 md:left-10 z-30">
                    <div className="bg-black/50 backdrop-blur-xl border border-white/10 p-3 rounded-full text-white hover:bg-[#10b981] hover:text-black transition-all shadow-lg">
                        <FaArrowLeft />
                    </div>
                </Link>

                <div className="absolute bottom-16 left-6 md:left-24 z-20">
                    <span className="text-[#10b981] font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-4 block drop-shadow-lg">
                        {tour.country}
                    </span>
                    <h1 className="text-4xl md:text-8xl font-black text-white italic tracking-tighter uppercase leading-none drop-shadow-2xl">
                        {tour.title}
                    </h1>
                </div>
            </div>

            {/* Asosiy Content */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-24 grid grid-cols-1 lg:grid-cols-3 gap-16 mt-20">
                
                {/* Chap tomondagi ma'lumotlar */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-[#10b981] pl-6 uppercase tracking-tight">
                            Sayohat haqida batafsil
                        </h2>
                        <p className="text-lg md:text-xl leading-relaxed text-gray-400 font-light">
                            {tour.about || "Tabiat mo'jizalarini biz bilan kashf qiling. Ushbu tur davomida unutilmas lahzalar va yuqori darajadagi servis sizni kutmoqda."}
                        </p>
                    </section>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-[#0d1a12] p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-[#10b981]/30 transition-all duration-500">
                            <FaRegClock className="text-[#10b981] text-4xl mb-4 group-hover:rotate-12 transition-transform" />
                            <h4 className="text-white font-bold uppercase text-[10px] tracking-widest mb-1 opacity-50">Mavsum</h4>
                            <p className="text-lg text-white font-semibold">{tour.time}</p>
                        </div>
                        <div className="bg-[#0d1a12] p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-[#10b981]/30 transition-all duration-500">
                            <FaCalendarAlt className="text-[#10b981] text-4xl mb-4 group-hover:rotate-12 transition-transform" />
                            <h4 className="text-white font-bold uppercase text-[10px] tracking-widest mb-1 opacity-50">Davomiyligi</h4>
                            <p className="text-lg text-white font-semibold">{tour.days} kun / {tour.days - 1} kecha</p>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Band qilish) */}
                <div className="lg:col-span-1">
                    <div className="bg-[#10b981] p-8 md:p-10 rounded-[3rem] sticky top-10 text-black shadow-2xl shadow-emerald-500/10 border-t-4 border-white/20">
                        <span className="font-bold text-[10px] uppercase tracking-[0.2em] opacity-70">Sayohat Narxi</span>
                        <div className="flex items-end gap-3 mt-2 mb-8">
                            <h2 className="text-5xl font-black tracking-tighter leading-none">${finalPrice.toLocaleString()}</h2>
                            {tour.sale > 0 && (
                                <span className="line-through opacity-40 font-bold text-xl mb-1">${tour.price}</span>
                            )}
                        </div>
                        
                        <button className="w-full bg-black text-white font-bold py-5 rounded-2xl uppercase tracking-widest hover:bg-zinc-800 transition-all active:scale-95 mb-6 shadow-xl">
                            Hozir Band Qiling
                        </button>

                        <div className="space-y-4 border-t border-black/10 pt-6">
                            <div className="flex items-center gap-3 text-[11px] font-bold uppercase">
                                <FaCheckCircle className="text-black/50 text-base" /> 
                                <span>Xavfsiz to'lov tizimi</span>
                            </div>
                            <p className="text-[10px] opacity-70 leading-relaxed italic font-medium">
                                * To'lovni amalga oshirishdan oldin operatorimiz bilan bog'lanib, bo'sh joylarni aniqlashtirishingizni iltimos qilamiz.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}