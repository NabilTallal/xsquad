// components/Footer.js
'use client';

import Link from 'next/link';
import InstagramIcon from "@/components/Icons/InstagramIcon";

export default function Footer() {
    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const section = document.getElementById(sectionId);
        if (section) {
            const headerOffset = 80;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    };

    return (
        <footer className="bg-black text-white/90 py-12 px-4 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-white/5">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <h3 className="text-lg font-light tracking-[0.3em] text-white mb-2">X SQUAD</h3>
                        <p className="text-sm text-white/70 max-w-xs leading-relaxed">
                            Visual storytelling through photography and videography.
                        </p>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="text-[10px] tracking-[0.2em] uppercase text-white mb-3">Explore</h4>
                        <ul className="space-y-2 text-sm text-white/70 font-light">
                            <li><a href="#work" onClick={(e) => scrollToSection(e, 'work')} className="hover:text-white transition-colors">Work</a></li>
                            <li><a href="#reels" onClick={(e) => scrollToSection(e, 'reels')} className="hover:text-white transition-colors">Reels</a></li>
                            <li><a href="#team" onClick={(e) => scrollToSection(e, 'team')} className="hover:text-white transition-colors">Team</a></li>
                            <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-[10px] tracking-[0.2em] uppercase text-white mb-3">Services</h4>
                        <ul className="space-y-2 text-sm text-white/70 font-light">
                            <li className="hover:text-white transition-colors cursor-default">Weddings</li>
                            <li className="hover:text-white transition-colors cursor-default">Shop Openings</li>
                            <li className="hover:text-white transition-colors cursor-default">Brand Ads</li>
                            <li className="hover:text-white transition-colors cursor-default">Events</li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="text-[10px] tracking-[0.2em] uppercase text-white mb-3">Connect</h4>
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com/xsquad.studio"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-white transition-colors"
                            >
                                <InstagramIcon className="w-4 h-4" />
                            </a>
                            <a
                                href="https://wa.me/34900123456"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-white transition-colors"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                            </a>
                            <a
                                href="mailto:studio@xsquad.com"
                                className="text-white hover:text-white transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                        </div>
                        <p className="text-sm text-white/50 mt-3">studio@xsquad.com</p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white font-light">
                    <p>© 2026 X SQUAD. All rights reserved.</p>
                    <div className="flex items-center gap-6 tracking-[0.15em] uppercase">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <span className="text-white/20">|</span>
                        <span className="text-white/50 tracking-[0.1em]">
            developed by <a
                            href="https://instagram.com/mohamedtallal"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-white transition-colors"
                        >
                @T4llal
            </a>
        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}