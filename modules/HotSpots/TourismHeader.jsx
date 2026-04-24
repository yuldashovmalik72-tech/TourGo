"use client"
import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion';
import { FaMapPin, FaArrowRight } from "react-icons/fa6";
import Link from 'next/link';

export default function TourismHeader() {
    const [isVideoVisible, setIsVideoVisible] = useState(false);
    const [mounted, setMounted] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isVideoVisible && videoRef.current) {
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Silently handle the play interruption
                    console.log("Autoplay waiting for user interaction or mount.");
                });
            }
        }
    }, [isVideoVisible]);

    if (!mounted) return null;

    return (
        <header className="relative w-full h-[85vh] bg-[#0a0a0a] overflow-hidden flex items-center">
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ scale: 1.2, opacity: 1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    onAnimationComplete={() => setIsVideoVisible(true)}
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80"
                    className={`w-full h-full object-cover transition-opacity duration-1000 absolute inset-0 ${
                        isVideoVisible ? 'opacity-0' : 'opacity-60'
                    }`}
                    alt="Tourism Background"
                />

                {isVideoVisible && (
                    <video
                        ref={videoRef}
                        loop
                        muted
                        playsInline
                        autoPlay
                        className="absolute inset-0 w-full h-full object-cover opacity-60"
                    >
                        <source src="https://assets.mixkit.co/videos/preview/mixkit-boat-on-a-lake-with-mountains-in-the-background-42023-large.mp4" type="video/mp4" />
                    </video>
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent z-[1]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#1a4d2e]/20 z-[1]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="flex items-center gap-2 mb-6"
                    >
                        <div className="w-12 h-[2px] bg-[#1a4d2e]"></div>
                        <span className="text-[#1a4d2e] font-bold tracking-[0.3em] uppercase text-sm">
                            Sarguzasht kutmoqda
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-white text-5xl md:text-8xl font-black leading-tight mb-6"
                    >
                        Orzuyingizdagi <span className="text-[#1a4d2e]">Nuqtalarini</span> <br />
                        Kashf Et
                    </motion.h1>

                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
                    >
                        Dunyoning eng yashil burchaklariga unutilmas sayohat. Biz bilan tabiatning sof go'zalligini his qiling va yangi ufqlarni zabt eting.
                    </motion.p>

                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button className="bg-[#1a4d2e] hover:bg-[#143a22] text-white px-8 py-4 rounded-sm flex items-center gap-3 font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-[#1a4d2e]/20">
                            Sayohatni boshlash <FaArrowRight size={18} />
                        </button>

                        <Link href={"/map"} className="border border-white/20 hover:border-[#1a4d2e] text-white px-8 py-4 rounded-sm flex items-center gap-3 font-bold transition-all bg-white/5 backdrop-blur-sm group">
                            <FaMapPin size={18} className="text-[#1a4d2e] group-hover:scale-110 transition-transform" /> 
                            Xaritada ko'rish
                        </Link>
                    </motion.div>
                </div>
            </div>

            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -right-20 -bottom-20 w-[500px] h-[500px] border-[1px] border-[#1a4d2e]/20 rounded-full hidden lg:block z-0"
            />
        </header>
    )
}