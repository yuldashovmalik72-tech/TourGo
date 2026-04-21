import Link from "next/link";
import React from "react";

export default function SpotCard({ data, country }) {
  // Agar ushbu davlat uchun ma'lumot bo'lmasa, bo'limni ko'rsatmaslik
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className="text-5xl text-white font-bold mb-12">{country}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl overflow-hidden group cursor-pointer hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
          >
            {/* Image Section */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Stars - Backenddagi 'star' maydoniga moslandi */}
              <span className="absolute top-3 right-3 bg-white/90 text-[#0d1a12] text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                <svg className="w-3 h-3 fill-[#f5c842]" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {item.star}%
              </span>

              {/* Title on image */}
              <h3 className="absolute bottom-3 left-4 text-white text-lg font-bold tracking-tight">
                {item.title}
              </h3>
            </div>

            {/* Body Section */}
            <div className="p-4 bg-white">
              {/* Meta info (Days and Time) */}
              <div className="flex gap-3 mb-3">
                <span className="flex items-center gap-1 text-[#0d1a12] text-[11px] bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {item.days} kun
                </span>
                <span className="flex items-center gap-1 text-[#0d1a12] text-[11px] bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {item.time}
                </span>
              </div>

              {/* About text */}
              <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2 h-8">
                {item.about}
              </p>

              {/* Footer (Price and Button) */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <span className="text-[#1a4d2e] text-xl font-bold">
                    {item.sale > 0 ? (item.price - (item.price * (item.sale / 100))).toLocaleString() : item.price.toLocaleString()}
                    {" "}$
                  </span>
                  <span className="text-gray-400 text-xs ml-1">/ kishi</span>
                </div>
                <Link href={`/hotspots/${item.id}`}>
                  <button className="bg-[#0d1a12] text-[#6ee09a] text-sm font-medium px-4 py-2 rounded-xl hover:bg-[#1a4d2e] transition-colors duration-200">
                    Ko'rish →
                  </button></Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}