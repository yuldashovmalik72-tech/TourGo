import HotCard from '@/modules/HotSpots/HotCard';
import TourismHeader from '@/modules/HotSpots/TourismHeader';
import React from 'react';

export default async function HotSpotsPage() {
    // API dan ma'lumot olish (Server Component)
    let data = [];
    try {
        const res = await fetch("https://69e66657ce4e908a155f7a14.mockapi.io/TourGo", {
            cache: 'no-store'
        });

        if (!res.ok) throw new Error("Ma'lumot olishda xatolik");
        data = await res.json();
    } catch (error) {
        return (
            <div className="h-screen bg-[#0a1a0f] flex items-center justify-center">
                <h3 className="text-[#10b981] text-xl font-serif">
                    Ma'lumot topilmadi yoki xatolik yuz berdi...
                </h3>
            </div>
        );
    }

    // Mavsumlar ro'yxati
    const seasons = ["Bahor", "Yoz", "Kuz", "Qish"];

    return (
        <div className='bg-[#0a1a0f] min-h-screen pb-20'>
            {/* Animatsiyali Header */}
            <TourismHeader />
            
            <div className='max-w-[1440px] mx-auto px-6 md:px-20 -mt-10 relative z-20'>
                {seasons.map((season) => {
                    const filteredData = data.filter((item) => item.time === season);
                    
                    // Agar bu mavsumda turlar bo'lsa ko'rsatadi
                    if (filteredData.length > 0) {
                        return (
                            <HotCard 
                                key={season}
                                data={filteredData} 
                                time={season} 
                            />
                        );
                    }
                    return null;
                })}
            </div>
            
            {/* Pastki dekoratsiya */}
            <div className="text-center mt-20 opacity-20">
                <p className="text-[#10b981] font-serif text-sm uppercase tracking-[0.5em]">
                    TourGo Premium Experience
                </p>
            </div>
        </div>
    );
}