// components/Header.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const section = document.getElementById(sectionId);
        if (section) {
            const headerOffset = 80;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    return (
        <header className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[95%] max-w-7xl ${
            isScrolled
                ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-black/10 border border-white/30'
                : 'bg-black/20 backdrop-blur-xl border border-white/10'
        } rounded-2xl`}>

            {/* Glow Effect - Outer */}
            <div className={`absolute -inset-0.5 rounded-2xl blur-xl transition-opacity duration-500 ${
                isScrolled
                    ? 'opacity-0'
                    : 'opacity-30 bg-gradient-to-r from-white/20 via-white/5 to-white/20'
            }`}></div>

            {/* Glow Effect - Inner */}
            <div className={`absolute -inset-0.5 rounded-2xl blur-2xl transition-opacity duration-500 ${
                isScrolled
                    ? 'opacity-0'
                    : 'opacity-20 bg-gradient-to-r from-white/30 via-transparent to-white/30'
            }`}></div>

            <nav className="relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className={`text-2xl font-light tracking-[0.3em] transition-all duration-300 hover:scale-105 ${
                            isScrolled ? 'text-black' : 'text-white'
                        }`}
                    >
                        X SQUAD
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
                        {[
                            { name: 'Work', href: '#work' },
                            { name: 'Reels', href: '#reels' },
                            { name: 'Team', href: '#team' },
                            { name: 'Contact', href: '#contact' },
                        ].map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href.replace('#', ''))}
                                className={`group relative text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                                    isScrolled ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'
                                }`}
                            >
                                {item.name}
                                {/* Underline glow effect */}
                                <span className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                                    isScrolled ? 'bg-black' : 'bg-white'
                                }`}></span>
                            </a>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`md:hidden p-2 transition-colors ${
                            isScrolled ? 'text-white' : 'text-white'
                        }`}
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span className={`w-full h-0.5 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''} ${
                                isScrolled ? 'bg-black' : 'bg-white'
                            }`}></span>
                            <span className={`w-full h-0.5 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''} ${
                                isScrolled ? 'bg-black' : 'bg-white'
                            }`}></span>
                            <span className={`w-full h-0.5 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''} ${
                                isScrolled ? 'bg-black' : 'bg-white'
                            }`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden overflow-hidden transition-all duration-500 ${
                    isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                    <div className="py-6 space-y-6 border-t border-black/10">
                        {[
                            { name: 'Work', href: '#work' },
                            { name: 'Reels', href: '#reels' },
                            { name: 'Team', href: '#team' },
                            { name: 'Contact', href: '#contact' },
                        ].map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href.replace('#', ''))}
                                className={`block text-sm tracking-[0.2em] uppercase transition-colors ${
                                    isScrolled
                                        ? 'text-black/80 hover:text-black'
                                        : 'text-white/90 hover:text-white'
                                }`}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    );
}