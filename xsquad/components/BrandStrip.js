// components/AsSeenInStrip.js
'use client';

import { useRef, useEffect } from 'react';

export default function AsSeenInStrip() {
    const marqueeRef = useRef(null);

    useEffect(() => {
        const marquee = marqueeRef.current;
        if (!marquee) return;

        let scrollPos = 0;
        const speed = 0.5;
        const totalWidth = marquee.scrollWidth / 2;

        const animate = () => {
            scrollPos += speed;
            if (scrollPos >= totalWidth) {
                scrollPos = 0;
            }
            marquee.scrollLeft = scrollPos;
            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, []);

    const publications = [
        'VOGUE',
        'ELLE',
        'HARPER\'S BAZAAR',
        'THE EDIT',
        'LUXE',
        'BRIDES',
        'STYLE',
    ];

    return (
        <div className="relative py-4 bg-gray-50 border-y border-gray-100 overflow-hidden">
            <div className="flex items-center gap-6 absolute left-4 top-1/2 -translate-y-1/2 z-10">
                <span className="text-[8px] tracking-[0.3em] uppercase text-gray-400 whitespace-nowrap">As Seen In</span>
                <span className="w-px h-4 bg-gray-300"></span>
            </div>

            <div
                ref={marqueeRef}
                className="flex gap-12 overflow-hidden select-none ml-24"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {[...publications, ...publications].map((pub, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 flex items-center"
                    >
                        <span className="text-sm md:text-base font-light text-gray-500 tracking-[0.3em] uppercase whitespace-nowrap hover:text-gray-800 transition-colors">
                            {pub}
                        </span>
                        <span className="w-px h-4 bg-gray-200 ml-12"></span>
                    </div>
                ))}
            </div>

            <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>

            <style jsx>{`
                .marquee::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
}