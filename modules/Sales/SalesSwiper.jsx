"use client";
import React, { useEffect, useRef, useState } from "react";

export default function SalesSwiper() {
    const canvasRef = useRef(null);
    const [mounted, setMounted] = useState(false);
    const [visibleIds, setVisibleIds] = useState(new Set());

    useEffect(() => {
        setMounted(true);

        // TYPEWRITER funksiyasi
        const type = async (id, text, delay, speed = 50) => {
            const el = document.getElementById(id);
            if (!el) return;
            return new Promise((res) => {
                setTimeout(() => {
                    el.innerHTML = "";
                    [...text].forEach((ch, i) => {
                        const s = document.createElement("span");
                        s.className = "inline-block opacity-0 animate-[charIn_0.4s_ease_forwards]";
                        s.style.animationDelay = `${i * speed}ms`;
                        s.textContent = ch === " " ? "\u00A0" : ch;
                        el.appendChild(s);
                    });
                    setTimeout(res, text.length * speed + 200);
                }, delay);
            });
        };

        // Animatsiyalarni ketma-ket ishga tushirish
        (async () => {
            const show = (id, delay) => {
                setTimeout(() => {
                    // Muhim: React render qilishi uchun yangi Set nusxasini yaratamiz
                    setVisibleIds((prev) => new Set([...prev, id]));
                }, delay);
            };

            show("sw-ey", 300);
            await type("sw-t1", "HOZIROQ", 500, 100);
            await type("sw-t2", "SAYOHAT QILING", 100, 80);

            show("sw-dv", 100);
            show("sw-sb", 300);
            show("sw-bt", 600);
            show("sw-s0", 900);
            show("sw-s1", 1100);
            show("sw-s2", 1300);
        })();

        // CANVAS: Samolyotlar va izlar
        const cv = canvasRef.current;
        if (!cv) return;
        const ctx = cv.getContext("2d");

        const resize = () => {
            cv.width = window.innerWidth;
            cv.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        class Plane {
            constructor() {
                this.init();
            }

            init() {
                const w = window.innerWidth;
                const h = window.innerHeight;
                const side = Math.floor(Math.random() * 4);
                
                // Boshlang'ich nuqta
                if (side === 0) { this.x = Math.random() * w; this.y = -20; }
                else if (side === 1) { this.x = w + 20; this.y = Math.random() * h; }
                else if (side === 2) { this.x = Math.random() * w; this.y = h + 20; }
                else { this.x = -20; this.y = Math.random() * h; }

                // Nishon nuqta
                const tx = Math.random() * w;
                const ty = Math.random() * h;
                const a = Math.atan2(ty - this.y, tx - this.x);
                const sp = 0.8 + Math.random() * 1.5;
                
                this.vx = Math.cos(a) * sp;
                this.vy = Math.sin(a) * sp;
                this.size = 10 + Math.random() * 10;
                this.trail = [];
                this.maxTrail = 20;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                this.trail.push({ x: this.x, y: this.y });
                if (this.trail.length > this.maxTrail) this.trail.shift();

                // Ekrandan chiqsa, qayta yaratish
                if (this.x < -100 || this.x > window.innerWidth + 100 || 
                    this.y < -100 || this.y > window.innerHeight + 100) {
                    this.init();
                }
            }

            draw() {
                // Izni chizish
                if (this.trail.length > 2) {
                    ctx.beginPath();
                    for (let i = 0; i < this.trail.length - 1; i++) {
                        const opacity = (i / this.trail.length) * 0.4;
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                        ctx.lineWidth = 1.5;
                        ctx.moveTo(this.trail[i].x, this.trail[i].y);
                        ctx.lineTo(this.trail[i+1].x, this.trail[i+1].y);
                        ctx.stroke();
                    }
                }

                // Samolyot korpusi
                const angle = Math.atan2(this.vy, this.vx);
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(angle);
                ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
                ctx.beginPath();
                ctx.moveTo(this.size, 0);
                ctx.lineTo(-this.size, this.size * 0.4);
                ctx.lineTo(-this.size * 0.7, 0);
                ctx.lineTo(-this.size, -this.size * 0.4);
                ctx.fill();
                ctx.restore();
            }
        }

        const planes = Array.from({ length: 12 }, () => new Plane());
        let raf;
        const loop = () => {
            ctx.clearRect(0, 0, cv.width, cv.height);
            planes.forEach((p) => {
                p.update();
                p.draw();
            });
            raf = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(raf);
        };
    }, []);

    if (!mounted) return null;

    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#071a0e] font-sans">
            {/* Shriflar va Keyframe */}
            <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,300&display=swap" rel="stylesheet" />
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes charIn {
                    from { opacity: 0; transform: translateY(10px); filter: blur(5px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
            `}} />

            {/* Video Background */}
            <video className="absolute inset-0 w-full h-full object-cover opacity-30" autoPlay muted loop playsInline>
                <source src="https://assets.mixkit.co/videos/preview/mixkit-landscape-of-mountains-and-lakes-from-the-air-32816-large.mp4" type="video/mp4" />
            </video>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-[#071a0e]/90 z-[1]" />

            {/* Canvas Layers */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-[2] pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 text-center px-6 w-full max-w-6xl">
                <p id="sw-ey" className={`text-[10px] tracking-[6px] uppercase text-[#a0e0a8] mb-6 transition-opacity duration-1000 ${visibleIds.has("sw-ey") ? "opacity-100" : "opacity-0"}`}>
                    MAXSUS TAKLIF — CHEKLANGAN VAQT
                </p>

                <div className="font-light leading-tight text-white text-[clamp(2.5rem,10vw,7rem)] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    <div id="sw-t1" className="min-h-[1.1em] drop-shadow-2xl" />
                    <div id="sw-t2" className="min-h-[1.1em] text-[#7dcc85] italic drop-shadow-lg" />
                </div>

                <div id="sw-dv" className={`flex items-center justify-center gap-4 my-8 transition-opacity duration-1000 ${visibleIds.has("sw-dv") ? "opacity-100" : "opacity-0"}`}>
                    <span className="w-12 h-[1px] bg-green-500/30" />
                    <span className="text-[#7dcc85]/60 text-xs">✦</span>
                    <span className="w-12 h-[1px] bg-green-500/30" />
                </div>

                <p id="sw-sb" className={`text-[12px] tracking-[3px] uppercase text-white/50 mb-10 transition-opacity duration-1000 ${visibleIds.has("sw-sb") ? "opacity-100" : "opacity-0"}`}>
                    Siz uchun eng yaxshi narxlar, faqat bizda
                </p>

                <button id="sw-bt" className={`bg-[#7dcc85] text-[#071a0e] text-[11px] font-bold tracking-[4px] uppercase px-14 py-5 hover:bg-white hover:scale-105 transition-all duration-500 border-none cursor-pointer ${visibleIds.has("sw-bt") ? "opacity-100" : "opacity-0"}`}>
                    SAYOHATNI BOSHLASH →
                </button>
            </div>

            {/* Bottom Stats */}
            <div className="absolute bottom-10 flex gap-10 z-10">
                {[
                    ["sw-s0", "50+", "YONALISHLAR"],
                    ["sw-s1", "30%", "CHEGIRMA"],
                    ["sw-s2", "5★", "XIZMAT"],
                ].map(([id, num, lbl]) => (
                    <div key={id} id={id} className={`text-center transition-opacity duration-1000 ${visibleIds.has(id) ? "opacity-100" : "opacity-0"}`}>
                        <div className="text-[#a0e0a8] text-3xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{num}</div>
                        <div className="text-[8px] tracking-widest text-white/30 mt-1 uppercase">{lbl}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}