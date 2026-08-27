// components/Reels.js
'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import InstagramIcon from './Icons/InstagramIcon';

const reels = [
    {
        id: 1,
        title: '@AquaFun',
        video: 'https://res.cloudinary.com/fvcf72w8/video/upload/v1787859709/reel4.mp4',
        views: '493.4K',
        duration: '0:45'
    },
    {
        id: 2,
        title: 'Forever Begins',
        video: 'https://res.cloudinary.com/fvcf72w8/video/upload/v1787859698/reel2.mp4',
        views: '30.2K',
        duration: '0:21'
    },
    {
        id: 3,
        title: '@QuadForMarina',
        video: 'https://res.cloudinary.com/fvcf72w8/video/upload/v1787859705/reel3.mp4',
        views: '45.5K',
        duration: '0:45'
    },
    {
        id: 4,
        title: '@MoRiderX',
        video: 'https://res.cloudinary.com/fvcf72w8/video/upload/v1787859553/reel1.mp4',
        views: '51.2K',
        duration: '0:35'
    },
];

export default function Reels() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    const autoPlayRef = useRef(null);

    const currentReel = reels[currentIndex];
    const totalReels = reels.length;

    useEffect(() => {
        if (isPlaying && !isTransitioning) {
            autoPlayRef.current = setInterval(() => {
                setIsTransitioning(true);
                setTimeout(() => {
                    setCurrentIndex((prev) => (prev + 1) % totalReels);
                    setIsTransitioning(false);
                }, 300);
            }, 4000);
        } else {
            clearInterval(autoPlayRef.current);
        }

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isPlaying, isTransitioning, totalReels]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        video.pause();
        video.currentTime = 0;
        video.load();

        const playTimeout = setTimeout(() => {
            video.play().catch(() => {});
            setIsPlaying(true);
        }, 200);

        return () => clearTimeout(playTimeout);
    }, [currentIndex]);

    const nextReel = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        clearInterval(autoPlayRef.current);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % totalReels);
            setIsTransitioning(false);
        }, 400);
    };

    const prevReel = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        clearInterval(autoPlayRef.current);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + totalReels) % totalReels);
            setIsTransitioning(false);
        }, 400);
    };

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (isPlaying) {
            video.pause();
            setIsPlaying(false);
        } else {
            video.play().catch(() => {});
            setIsPlaying(true);
        }
    };

    return (
        <section id="reels" className="py-24 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-xs tracking-[0.3em] uppercase text-gray-400 block mb-2">Instagram Reels</span>
                    <h2 className="text-4xl md:text-5xl font-light text-black">
                        Scroll Through <span className="font-medium">Our Work</span>
                    </h2>
                    <div className="w-12 h-px bg-black/10 mx-auto mt-4"></div>
                    <p className="text-gray-400 text-sm tracking-[0.2em] uppercase mt-2">
                        {isPlaying ? '▶ Auto-playing' : '⏸ Paused'}
                    </p>
                </div>

                {/* Carousel Container */}
                <div
                    ref={containerRef}
                    className="relative max-w-md mx-auto group"
                >
                    <div className="relative aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
                        {/* Video/Image */}
                        <div className="relative w-full h-full">
                            {currentReel.video ? (
                                <video
                                    ref={videoRef}
                                    src={currentReel.video}
                                    poster={currentReel.poster || ''}
                                    className="w-full h-full object-cover"
                                    muted
                                    playsInline
                                    preload="metadata"
                                />
                            ) : (
                                <Image
                                    src={currentReel.thumbnail}
                                    alt={currentReel.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            )}

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

                            {/* Title & Info */}
                            <div className="absolute bottom-20 left-0 right-0 px-6 text-white pointer-events-none">
                                <p className="text-xl font-light">{currentReel.title}</p>
                                <div className="flex items-center gap-4 mt-2">
                                    <span className="text-xs text-white/60 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
</svg>
                                        {currentReel.views}
                                    </span>
                                    <span className="text-xs text-white/60">{currentReel.duration}</span>
                                </div>
                            </div>

                            {/* Play/Pause Button */}
                            <button
                                onClick={togglePlay}
                                className="absolute inset-0 w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-sm"
                            >
                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 hover:scale-110 transition-transform">
                                    {isPlaying ? (
                                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    )}
                                </div>
                            </button>

                            {/* Navigation Arrows */}
                            <button
                                onClick={prevReel}
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all text-white opacity-0 group-hover:opacity-100"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={nextReel}
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all text-white opacity-0 group-hover:opacity-100"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>

                            {/* Indicator Dots */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                                {reels.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            if (isTransitioning) return;
                                            setIsTransitioning(true);
                                            clearInterval(autoPlayRef.current);
                                            setTimeout(() => {
                                                setCurrentIndex(index);
                                                setIsPlaying(true);
                                                setIsTransitioning(false);
                                            }, 300);
                                        }}
                                        className={`transition-all duration-300 rounded-full ${
                                            index === currentIndex
                                                ? 'w-6 h-1.5 bg-white'
                                                : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/60'
                                        }`}
                                    />
                                ))}
                            </div>

                            {/* Current indicator */}
                            <div className="absolute top-4 right-4 text-white/40 text-xs tracking-[0.2em] uppercase">
                                {currentIndex + 1} / {totalReels}
                            </div>
                        </div>
                    </div>
                </div>

                {/* View All on Instagram - Updated with proper icon */}
                <div className="text-center mt-8">
                    <a
                        href="https://instagram.com/xsquad.studio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 py-3 border border-black/20 text-black hover:bg-black hover:text-white transition-all duration-300 text-sm tracking-[0.2em] uppercase rounded-full"
                    >
                        <InstagramIcon className="w-5 h-5" />
                        View All on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
}