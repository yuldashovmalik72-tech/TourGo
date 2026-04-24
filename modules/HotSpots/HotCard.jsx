"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaRegClock, FaStar } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

export default function HotCard({ data, time }) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted || !data || data.length === 0) return null;

    return (
        <div className="w-full py-12 border-b border-white/5 last:border-0">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-2 h-10 bg-[#10b981] rounded-full" />
                <h2 className="text-4xl text-white font-black tracking-tight uppercase">
                    {time} <span className="text-[#10b981]/50 text-xl ml-2">Sayohatlari</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {data.map((item, index) => {
                    const finalPrice = item.sale > 0
                        ? item.price - (item.price * (item.sale / 100))
                        : item.price;

                    return (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="bg-[#0d1a12] border border-white/5 rounded-[2rem] overflow-hidden group hover:border-[#10b981]/30 transition-all duration-500"
                        >
                            <div className="relative h-60 overflow-hidden">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a12] via-transparent to-transparent" />

                                {item.sale > 0 && (
                                    <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase z-10">
                                        {item.sale}% OFF
                                    </div>
                                )}

                                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-[#fbbf24] text-xs font-bold px-3 py-1.5 rounded-2xl flex items-center gap-1.5 border border-white/10 z-10">
                                    <FaStar /> {item.star}%
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="text-[#10b981] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                                    {item.country}
                                </p>
                                <h3 className="text-white text-xl font-bold mb-3 truncate group-hover:text-[#10b981] transition-colors">
                                    {item.title}
                                </h3>

                                <div className="flex gap-4 mb-6">
                                    <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
                                        <FaCalendarAlt className="text-[#10b981]" /> {item.days} kun
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
                                        <FaRegClock className="text-[#10b981]" /> {item.time}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                                    <div className="flex flex-col">
                                        {item.sale > 0 && (
                                            <span className="text-gray-500 text-[10px] line-through decoration-red-500/50">
                                                ${item.price.toLocaleString()}
                                            </span>
                                        )}
                                        <span className="text-[#10b981] text-xl font-black">
                                            ${finalPrice.toLocaleString()}
                                        </span>
                                    </div>
                                    <Link href={`/hotspots/${item.id}`}>
                                        <button className="bg-white/5 hover:bg-[#10b981] text-white hover:text-black p-3 rounded-2xl transition-all duration-300">
                                            <FaArrowRight size={16} />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}