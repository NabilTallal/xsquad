// components/Hero.js
'use client';

import { useEffect, useRef } from 'react';
import { MockFrame } from 'react-mockframe';
import 'react-mockframe/styles/mockframe.css';

export default function Hero() {
    const textRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                }
            });
        }, { threshold: 0.1 });

        if (textRef.current) observer.observe(textRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="work" className="relative min-h-screen flex items-center bg-black overflow-hidden pt-20">
            {/* Blurred Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    src="https://res.cloudinary.com/fvcf72w8/video/upload/v1787859825/background.mp4"
                    className="
                    w-full h-full
                    object-cover
                    blur-sm
                    scale-[4] sm:scale-[1.2] md:scale-[1.1] lg:scale-100
                    object-center"
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div className="absolute inset-0 bg-black/70"></div>
            </div>

            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh] py-8 lg:py-0">
                        {/* Left Content */}
                        <div
                            ref={textRef}
                            className="text-white opacity-0 translate-y-8 transition-all duration-1000"
                        >
                            <span className="inline-block text-xs tracking-[0.3em] uppercase border border-white/30 px-3 sm:px-4 py-1.5 mb-4 sm:mb-6">
                                X SQUAD
                            </span>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-4 sm:mb-6">
                                Visual Stories
                                <br />
                                <span className="font-medium">That Last</span>
                            </h1>
                            <div className="w-12 sm:w-16 h-px bg-white/30 mb-4 sm:mb-6"></div>
                            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 max-w-lg leading-relaxed">
                                We capture the moments that matter - weddings, shop openings,
                                brand ads, and every story in between.
                            </p>

                            <div className="flex flex-wrap gap-2 sm:gap-3 mt-5 sm:mt-8">
                                {['Weddings', 'Shop Openings', 'Ads', 'Events', 'Portraits'].map((tag) => (
                                    <span key={tag} className="text-[9px] sm:text-xs tracking-[0.15em] uppercase border border-white/20 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-white/60 hover:bg-white/10 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-6 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
                                <a
                                    href="#reels"
                                    className="inline-flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3 bg-white text-black hover:bg-gray-100 transition-all text-[10px] sm:text-sm tracking-[0.2em] uppercase rounded-full"
                                >
                                    Watch Reels
                                    <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    </svg>
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3 border border-white/30 text-white hover:bg-white/10 transition-all text-[10px] sm:text-sm tracking-[0.2em] uppercase rounded-full"
                                >
                                    Contact Us
                                </a>
                            </div>
                        </div>

                        {/* Right - Local Video in Phone Frame */}
                        <div className="flex justify-center lg:justify-end">
                            <div className="relative w-3.6/4 sm:w-2/3 md:w-3/5 lg:w-4/5 max-w-md mx-auto lg:mx-0">
                                {/* Ambient glow */}
                                <div className="absolute -inset-3 sm:-inset-4 bg-white/5 rounded-full blur-2xl"></div>

                                {/* Phone Frame with Local Video */}
                                <div className="flex justify-center">
                                    <MockFrame
                                        device="iPhone 17"
                                        color="black"
                                        zoom={0.85}
                                    >
                                        <div className="w-full h-full bg-black">
                                            <video
                                                src="https://res.cloudinary.com/fvcf72w8/video/upload/v1787859840/hero.mp4"
                                                className="w-full h-full object-cover"
                                                autoPlay
                                                loop
                                                muted
                                                playsInline
                                            />
                                        </div>
                                    </MockFrame>
                                </div>

                                {/* Label */}
                                <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-[7px] sm:text-[9px] tracking-[0.3em] uppercase whitespace-nowrap">
                                    X SQUAD Reel
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}