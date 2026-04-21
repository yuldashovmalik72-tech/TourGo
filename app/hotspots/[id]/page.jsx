import React from 'react';
import { FaCalendarAlt, FaRegClock, FaStar, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

// SEO uchun Metadata (Ixtiyoriy lekin tavsiya etiladi)
export async function generateMetadata({ params }) {
    const { id } = await params;
    const tour = await getTourData(id);
    return {
        title: tour ? `${tour.title} - TourGo Sayohati` : "Sayohat tafsilotlari",
    };
}

async function getTourData(id) {
    try {
        const res = await fetch(`https://69e66657ce4e908a155f7a14.mockapi.io/TourGo/${id}`, {
            next: { revalidate: 3600 } // Ma'lumotni har soatda yangilash (cache o'rniga yaxshiroq)
        });
        if (!res.ok) return null;
        return res.json();
    } catch (error) {
        return null;
    }
}

export default async function TourDetailsPage({ params }) {
    const { id } = await params;
    const tour = await getTourData(id);

    if (!tour) {
        return (
            <div className="h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
                <h1 className="text-[#10b981] text-2xl font-bold">Ma'lumot topilmadi</h1>
                <Link href="/" className="text-white bg-white/10 px-6 py-2 rounded-full hover:bg-[#10b981] transition-all">
                    Bosh sahifaga qaytish
                </Link>
            </div>
        );
    }

    const finalPrice = tour.sale > 0 
        ? tour.price - (tour.price * (tour.sale / 100)) 
        : tour.price;

    return (
        <div className="bg-[#0a0a0a] min-h-screen text-slate-300 pb-20">
            {/* Hero Section */}
            <div className="relative h-[65vh] w-full">
                <img 
                    src={tour.img} 
                    className="w-full h-full object-cover" 
                    alt={tour.title}
                    loading="eager" // Hero rasm tezroq yuklanishi uchun
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                
                <Link href="/" className="absolute top-10 left-10 z-10">
                    <div className="bg-black/50 backdrop-blur-xl border border-white/10 p-3 rounded-full text-white hover:bg-[#10b981] hover:text-black transition-all">
                        <FaArrowLeft />
                    </div>
                </Link>

                <div className="absolute bottom-16 left-10 md:left-24">
                    <span className="text-[#10b981] font-bold tracking-[0.4em] uppercase text-sm mb-4 block">
                        {tour.country}
                    </span>
                    <h1 className="text-5xl md:text-8xl font-black text-white italic tracking-tighter uppercase leading-none">
                        {tour.title}
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-[1400px] mx-auto px-10 md:px-24 grid grid-cols-1 lg:grid-cols-3 gap-16 mt-20">
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-[#10b981] pl-6 uppercase tracking-tight">
                            Sayohat haqida batafsil
                        </h2>
                        <p className="text-xl leading-relaxed text-gray-400">
                            {tour.about || "Tabiat mo'jizalarini biz bilan kashf qiling. Ushbu tur davomida unutilmas lahzalar va yuqori darajadagi servis sizni kutmoqda."}
                        </p>
                    </section>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-[#0d1a12] p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-[#10b981]/50 transition-all">
                            <FaRegClock className="text-[#10b981] text-4xl mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">Mavsum</h4>
                            <p className="text-lg">{tour.time}</p>
                        </div>
                        <div className="bg-[#0d1a12] p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-[#10b981]/50 transition-all">
                            <FaCalendarAlt className="text-[#10b981] text-4xl mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">Davomiyligi</h4>
                            <p className="text-lg">{tour.days} kun / {tour.days - 1} kecha</p>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-[#10b981] p-10 rounded-[3rem] sticky top-10 text-black shadow-2xl shadow-emerald-500/20">
                        <span className="font-bold text-xs uppercase tracking-widest opacity-70">Sayohat Narxi</span>
                        <div className="flex items-center gap-4 mt-2 mb-8">
                            <h2 className="text-5xl font-black tracking-tighter">${finalPrice.toLocaleString()}</h2>
                            {tour.sale > 0 && <span className="line-through opacity-40 font-bold text-xl">${tour.price}</span>}
                        </div>
                        
                        <button className="w-full bg-black text-white font-black py-5 rounded-2xl uppercase tracking-widest hover:bg-zinc-900 transition-all active:scale-95 mb-4">
                            Hozir Band Qiling
                        </button>
                        <div className="flex flex-col gap-2">
                             <div className="flex items-center gap-2 text-[11px] font-bold uppercase opacity-70">
                                <FaCheckCircle /> Xavfsiz to'lov tizimi
                             </div>
                             <p className="text-[10px] opacity-60 leading-tight italic">
                                * To'lovni amalga oshirishdan oldin operator bilan bog'lanib joylarni aniqlashtiring.
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}