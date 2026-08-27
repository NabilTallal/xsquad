// components/StatsMarquee.js
'use client';

import { useRef, useEffect, useState } from 'react';

export default function StatsMarquee() {
    const marqueeRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const marquee = marqueeRef.current;
        if (!marquee) return;

        let scrollPos = 0;
        const speed = 0.6;
        const totalWidth = marquee.scrollWidth / 2;
        let animationId = null;

        const animate = () => {
            if (!isPaused) {
                scrollPos += speed;
                if (scrollPos >= totalWidth) {
                    scrollPos = 0;
                }
                marquee.scrollLeft = scrollPos;
            }
            animationId = requestAnimationFrame(animate);
        };

        // Start animation
        animationId = requestAnimationFrame(animate);

        // Cleanup
        return () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        };
    }, [isPaused]);

    const items = [
        { number: '200+', label: 'Projects' },
        { number: '50+', label: 'Satisfied Clients' },
        { number: '🇲🇦', label: 'Available all across Morocco' },
    ];

    return (
        <div
            className="relative py-4 bg-white border-y border-gray-100 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div
                ref={marqueeRef}
                className="flex gap-12 overflow-hidden select-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {[...items, ...items, ...items].map((item, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 flex items-center gap-3"
                    >
                        <span className="text-lg md:text-xl font-light text-black">
                            {item.number}
                        </span>
                        <span className="text-sm md:text-base font-light text-gray-400 tracking-[0.15em] uppercase">
                            {item.label}
                        </span>
                        <span className="w-px h-6 bg-gray-200"></span>
                    </div>
                ))}
            </div>

            {/* Gradient fades */}
            <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

            <style jsx>{`
                .marquee::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
}