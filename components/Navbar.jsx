"use client";

import Link from 'next/link'
import React, { useState, useEffect } from 'react'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
                className="fixed top-6 left-6 z-50 p-3 bg-extra text-qalin rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95 cursor-pointer"
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                )}
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <div className={`fixed top-0 left-0 h-screen w-64 bg-primary text-extra z-40 flex flex-col items-start pl-8 gap-6 pt-28 border-r border-extra/10 transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <NavLink href="/" label="Home" close={() => setIsOpen(false)} />
                <NavLink href="/sales" label="Sales" close={() => setIsOpen(false)} />
                <NavLink href="/hotspots" label="Hotspots" close={() => setIsOpen(false)} />
                <NavLink href="/map" label="World Map" close={() => setIsOpen(false)} />
            </div>
        </>
    )
}

// Takrorlanishni kamaytirish uchun kichik komponent
function NavLink({ href, label, close }) {
    return (
        <Link
            href={href}
            onClick={close}
            className="text-lg font-medium hover:text-white transition-all hover:translate-x-2"
        >
            {label}
        </Link>
    )
}