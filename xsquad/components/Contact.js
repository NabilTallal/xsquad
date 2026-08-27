// components/Contact.js
'use client';

import { useEffect, useRef } from 'react';
import InstagramIcon from "@/components/Icons/InstagramIcon";

export default function Contact() {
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

    return (
        <section id="contact" className="py-28 px-4 bg-white relative overflow-hidden">
            {/* Background - subtle depth with gray tones */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gray-100/50 rounded-full blur-3xl"></div>
                <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-gray-100/40 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gray-100/40 rounded-full blur-2xl"></div>
            </div>

            <div
                ref={sectionRef}
                className="max-w-5xl mx-auto relative z-10 opacity-0 translate-y-8 transition-all duration-1000"
            >
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs tracking-[0.4em] uppercase text-gray-900 block mb-4">Contact</span>
                    <h2 className="text-4xl md:text-6xl font-light text-black tracking-tight">
                        Let's create <span className="font-medium">together.</span>
                    </h2>
                    <div className="w-12 h-px bg-black/10 mx-auto mt-6"></div>
                    <p className="text-gray-800 text-base max-w-md mx-auto mt-4 leading-relaxed">
                        Have a project in mind? We'd love to hear about it.
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Instagram */}
                    <a
                        href="https://instagram.com/xsquad.studio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-2xl"></div>

                        <div className="relative flex flex-col items-center text-center">
                            <div className="relative mb-5">
                                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-black/10">
                                    <InstagramIcon className="w-7 h-7 fill text-white"/>
                                </div>
                                <div className="absolute -inset-1.5 border border-gray-200 rounded-full group-hover:border-black/20 transition-all duration-500"></div>
                            </div>

                            <h3 className="text-base font-light text-black">Instagram</h3>
                            <p className="text-xs text-gray-400 tracking-[0.1em] mt-1">@xsquad.studio</p>

                            <div className="w-10 h-px bg-gray-200 my-4"></div>

                            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                                Follow for daily inspiration and behind-the-scenes.
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-800 group-hover:text-black transition-all duration-300 group-hover:gap-3">
                                <span>Follow</span>
                                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </a>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/212635333211"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-2xl"></div>

                        <div className="relative flex flex-col items-center text-center">
                            <div className="relative mb-5">
                                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-black/10">
                                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                    </svg>
                                </div>
                                <div className="absolute -inset-1.5 border border-gray-200 rounded-full group-hover:border-black/20 transition-all duration-500"></div>
                            </div>

                            <h3 className="text-base font-light text-black">WhatsApp</h3>
                            <p className="text-xs text-gray-400 tracking-[0.1em] mt-1">+212 635-333211</p>

                            <div className="w-10 h-px bg-gray-200 my-4"></div>

                            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                                Direct chat with us - we reply within 24 hours.
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-800 group-hover:text-black transition-all duration-300 group-hover:gap-3">
                                <span>Chat now</span>
                                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:studio@xsquad.com"
                        className="group relative bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-2xl"></div>

                        <div className="relative flex flex-col items-center text-center">
                            <div className="relative mb-5">
                                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-black/10">
                                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="absolute -inset-1.5 border border-gray-200 rounded-full group-hover:border-black/20 transition-all duration-500"></div>
                            </div>

                            <h3 className="text-base font-light text-black">Email</h3>
                            <p className="text-xs text-gray-900 tracking-[0.1em] mt-1">studio@xsquad.com</p>

                            <div className="w-10 h-px bg-gray-200 my-4"></div>

                            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                                Send us an email and we'll get back to you quickly.
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-800 group-hover:text-black transition-all duration-300 group-hover:gap-3">
                                <span>Send</span>
                                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </a>
                </div>

                {/* Bottom */}
                <div className="text-center mt-12">
                    <p className="text-black text-xs tracking-[0.2em] uppercase">
                        We're here to help, reach out anytime !.
                    </p>
                </div>
            </div>
        </section>
    );
}