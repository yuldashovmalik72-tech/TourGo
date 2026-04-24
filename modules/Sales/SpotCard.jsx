import Link from "next/link";
import React from "react";
import Image from "next/image";

export default function SpotCard({ data, country }) {
  // Agar ushbu davlat uchun ma'lumot bo'lmasa, bo'limni ko'rsatmaslik
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full py-10">
      <h2 className="text-5xl text-white font-bold mb-12 border-l-4 border-[#1a4d2e] pl-6 uppercase tracking-tighter">
        {country}
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.map((item) => {
          // Chegirma narxini hisoblash
          const currentPrice = item.sale > 0 
            ? (item.price - (item.price * (item.sale / 100))) 
            : item.price;

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
            >
              {/* Rasm qismi */}
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Yulduzchalar (Star %) */}
                <span className="absolute top-3 right-3 bg-white/90 text-[#0d1a12] text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 z-10">
                  <svg className="w-3 h-3 fill-[#f5c842]" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {item.star}%
                </span>

                <h3 className="absolute bottom-3 left-4 text-white text-lg font-bold z-10">
                  {item.title}
                </h3>
              </div>

              {/* Body Qismi */}
              <div className="p-5 bg-white">
                <div className="flex gap-3 mb-3">
                  <span className="flex items-center gap-1 text-[#0d1a12] text-[10px] bg-gray-100 px-2 py-1 rounded-md font-bold uppercase">
                    {item.days} kun
                  </span>
                  <span className="flex items-center gap-1 text-[#0d1a12] text-[10px] bg-gray-100 px-2 py-1 rounded-md font-bold uppercase">
                    {item.time}
                  </span>
                </div>

                <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2 h-8">
                  {item.about}
                </p>

                {/* Footer (Narx va Link) */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[#1a4d2e] text-xl font-black">
                      ${currentPrice.toLocaleString()}
                    </span>
                    {item.sale > 0 && (
                        <span className="text-gray-400 text-[10px] line-through">
                            ${item.price.toLocaleString()}
                        </span>
                    )}
                  </div>
                  
                  <Link href={`/hotspots/${item.id}`}>
                    <button className="bg-[#0d1a12] text-[#6ee09a] text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#1a4d2e] transition-colors">
                      KO'RISH →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}