'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Header() {
    const logoRef = useRef<HTMLImageElement>(null);

    useGSAP(() => {
        gsap.to(logoRef.current, {
            filter: "drop-shadow(0 0 10px rgba(0, 255, 255, 0.6)) drop-shadow(0 0 20px rgba(255, 0, 255, 0.4))",
            repeat: -1,
            yoyo: true,
            duration: 2,
            ease: "sine.inOut"
        });
    });

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="relative z-50 flex items-center">
                    <div className="absolute top-1/2 left-0 -translate-y-1/3 h-60 w-80 -ml-10 overflow-visible">
                        <Image
                            ref={logoRef}
                            src="/logo.png"
                            alt="Parley Logo"
                            fill
                            className="object-contain mix-blend-screen scale-125"
                            priority
                        />
                    </div>
                    {/* Spacer to keep nav layout correct since logo is absolute */}
                    <div className="w-60 h-10" />
                </Link>

                {/* Search Bar - Hidden on small screens */}
                <div className="hidden flex-1 max-w-md mx-8 md:block">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search debates, hosts, or topics..."
                            className="w-full rounded-full border border-white/20 bg-white/5 py-2 px-4 pl-10 text-sm text-white placeholder-muted-gray focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan transition-all"
                        />
                        <svg className="absolute left-3 top-2.5 h-4 w-4 text-muted-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="text-sm font-medium text-muted-gray hover:text-white transition-colors"
                    >
                        Log In
                    </Link>
                    <Link
                        href="/signup"
                        className="rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta px-5 py-2 text-sm font-bold text-black transition-transform hover:scale-105 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </header>
    );
}
