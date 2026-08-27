// components/Team.js
'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { team } from '@/data/team';
import InstagramIcon from "@/components/Icons/InstagramIcon";

export default function Team() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                }
            });
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setDirection(1);
            setActiveIndex((prev) => (prev + 1) % team.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const nextMember = () => {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % team.length);
    };

    const prevMember = () => {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + team.length) % team.length);
    };

    const currentMember = team[activeIndex];

    return (
        <section id="team" className="min-h-screen py-20 md:py-28 px-4 relative overflow-hidden">
            {/* ========== BACKGROUND ========== */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://res.cloudinary.com/fvcf72w8/image/upload/v1787859947/logo.jpg"
                    alt="Team background"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/70"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20"></div>
            </div>

            {/* Ambient glow */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/3 rounded-full blur-3xl"></div>
            </div>

            {/* Decorative rings */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/5 rounded-full"></div>
            </div>

            {/* ========== CONTENT ========== */}
            <div
                ref={sectionRef}
                className="max-w-5xl mx-auto relative z-10 opacity-0 translate-y-8 transition-all duration-1000"
            >
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <span className="text-xs tracking-[0.4em] uppercase text-white/70 block mb-2">The Squad</span>
                    <h2 className="text-4xl md:text-6xl font-light text-white tracking-tight">
                        Meet the <span className="font-medium">Team</span>
                    </h2>
                    <div className="w-12 h-px bg-white/30 mx-auto mt-4"></div>
                    <p className="text-white/80 text-sm tracking-[0.2em] uppercase mt-4">Four creators, one vision</p>
                </div>

                {/* Member Showcase */}
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        {/* Image Side */}
                        <div className="relative h-[400px] md:h-[520px] overflow-hidden bg-black/20">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentMember.id}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.6, ease: "easeInOut" }}
                                    className="relative w-full h-full"
                                >
                                    <Image
                                        src={currentMember.image}
                                        alt={currentMember.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                                    <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-black/20 to-transparent"></div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Status badge */}
                            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
                                <span className="flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                                    </span>
                                    <span className="text-[8px] tracking-[0.2em] uppercase text-white/60">Available</span>
                                </span>
                            </div>

                            {/* Member name - mobile */}
                            <div className="absolute bottom-6 left-6 text-white md:hidden">
                                <p className="text-2xl font-light">{currentMember.name}</p>
                                <p className="text-xs text-white/50 uppercase tracking-wider">{currentMember.role}</p>
                            </div>
                        </div>

                        {/* Info Side */}
                        <div className="p-6 md:p-10 flex flex-col justify-center">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentMember.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.1 }}
                                >
                                    <div className="hidden md:block">
                                        <h3 className="text-3xl font-light text-white">
                                            {currentMember.name}
                                        </h3>
                                        <p className="text-sm text-white/100 uppercase tracking-wider mt-1">
                                            {currentMember.role}
                                        </p>
                                        <div className="w-10 h-px bg-white/100 my-4"></div>
                                    </div>

                                    <p className="text-white/70 font-light leading-relaxed text-sm md:text-base">
                                        {currentMember.bio}
                                    </p>

                                    <div className="flex items-center gap-4 mt-4">
                                        {currentMember.instagram && (
                                            <a
                                                href={currentMember.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-white/100 hover:text-white transition-all duration-300 group"
                                            >
                                                <InstagramIcon className="w-5 h-5" />
                                                <span className="text-xs tracking-[0.1em] uppercase">Follow</span>
                                            </a>
                                        )}
                                    </div>

                                    <div className="mt-6 text-[10px] text-white/90 font-mono tracking-wider">
                                        {String(activeIndex + 1).padStart(2, '0')} / {String(team.length).padStart(2, '0')}
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Navigation - Lighter buttons */}
                            <div className="flex items-center gap-4 mt-6">
                                <button
                                    onClick={prevMember}
                                    className="p-2 rounded-full border border-white/40 hover:bg-white hover:text-black transition-all duration-300 group"
                                >
                                    <svg className="w-4 h-4 text-white/70 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                <div className="flex gap-2">
                                    {team.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setDirection(index > activeIndex ? 1 : -1);
                                                setActiveIndex(index);
                                            }}
                                            className={`transition-all duration-500 rounded-full ${
                                                index === activeIndex
                                                    ? 'w-8 h-1.5 bg-white'
                                                    : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/50'
                                            }`}
                                        />
                                    ))}
                                </div>

                                <button
                                    onClick={nextMember}
                                    className="p-2 rounded-full border border-white/40 hover:bg-white hover:text-black transition-all duration-300 group"
                                >
                                    <svg className="w-4 h-4 text-white/70 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Thumbnails */}
                <div className="flex justify-center gap-3 mt-6">
                    {team.map((member, index) => (
                        <button
                            key={member.id}
                            onClick={() => {
                                setDirection(index > activeIndex ? 1 : -1);
                                setActiveIndex(index);
                            }}
                            className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden transition-all duration-500 border-2 ${
                                index === activeIndex
                                    ? 'border-white scale-110 shadow-lg shadow-white/20'
                                    : 'border-white/20 hover:border-white/40'
                            }`}
                        >
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}