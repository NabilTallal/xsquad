// components/Location.js
'use client';

import { useEffect, useRef } from 'react';
import InstagramIcon from "@/components/Icons/InstagramIcon";

export default function Location() {
    const sectionRef = useRef(null);
    const mapRef = useRef(null);
    const mapInstance = useRef(null);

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
        // Load Leaflet only on client side
        const loadMap = async () => {
            if (typeof window === 'undefined') return;

            try {
                const L = await import('leaflet');
                await import('leaflet/dist/leaflet.css');

                // Fix marker icons
                delete L.Icon.Default.prototype._getIconUrl;
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                });

                if (mapInstance.current) {
                    mapInstance.current.remove();
                    mapInstance.current = null;
                }

                const lat = 35.85046634536966;
                const lng = -5.3546332772748295;

                // Create map
                const map = L.map(mapRef.current, {
                    center: [lat, lng],
                    zoom: 15,
                    zoomControl: true,
                    dragging: true,
                    scrollWheelZoom: true,
                });
                mapInstance.current = map;

                // Add OpenStreetMap tiles (free, no API key)
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                    maxZoom: 19,
                }).addTo(map);

                // Custom marker
                const customIcon = L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="
                        background: #1a1a1a;
                        width: 16px;
                        height: 16px;
                        border-radius: 50%;
                        border: 3px solid white;
                        box-shadow: 0 0 20px rgba(0,0,0,0.3);
                    ">
                        <div style="
                            position: absolute;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -50%);
                            width: 4px;
                            height: 4px;
                            background: white;
                            border-radius: 50%;
                        "></div>
                    </div>`,
                    iconSize: [16, 16],
                    iconAnchor: [8, 8],
                });

                L.marker([lat, lng], { icon: customIcon })
                    .addTo(map)
                    .bindPopup(`
                        <div style="font-family: Inter, sans-serif; padding: 4px;">
                            <strong style="font-weight: 600; font-size: 14px;">X SQUAD Studio</strong>
                            <br>
                            <span style="color: #666; font-size: 12px;">📍 Your Studio Address</span>
                        </div>
                    `);

                // Force map to render correctly
                setTimeout(() => {
                    map.invalidateSize();
                }, 200);

            } catch (error) {
                console.error('Error loading map:', error);
            }
        };

        loadMap();

        return () => {
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, []);

    const lat = 35.85046634536966;
    const lng = -5.3546332772748295;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    return (
        <section id="location" className="py-24 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div
                    ref={sectionRef}
                    className="opacity-0 translate-y-8 transition-all duration-1000"
                >
                    <div className="text-center mb-16">
                        <span className="text-xs tracking-[0.3em] uppercase text-gray-800 block mb-2">Visit Us</span>
                        <h2 className="text-4xl md:text-5xl font-light text-black">
                            Our <span className="font-medium">Studio</span>
                        </h2>
                        <div className="w-12 h-px bg-black/10 mx-auto mt-4"></div>
                        <p className="text-gray-500 text-lg font-light mt-4 max-w-2xl mx-auto">
                            We're based in the heart of the city, ready to bring your vision to life.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Map - Leaflet with OpenStreetMap */}
                        <div className="relative h-[400px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                            <div ref={mapRef} className="w-full h-full" />
                            <div className="absolute bottom-3 left-3 text-[8px] text-gray-400 bg-white/80 px-2 py-0.5 rounded">
                                © OpenStreetMap
                            </div>
                        </div>

                        {/* Location Details */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl font-light text-black mb-4">Studio Address</h3>
                                <div className="space-y-3 text-gray-600 font-light">
                                    <p className="flex items-start gap-3">
                                        <svg className="w-5 h-5 mt-0.5 text-black flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>Al Hofra, Near Coffee Boukhari<br />Fnideq, Morocco</span>
                                    </p>
                                    <p className="flex items-start gap-3">
                                        <svg className="w-5 h-5 mt-0.5 text-black flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <span>+212 635-333211</span>
                                    </p>
                                    <p className="flex items-start gap-3">
                                        <svg className="w-5 h-5 mt-0.5 text-black flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <span>studio@xsquad.com</span>
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-200">
                                <h4 className="text-sm tracking-[0.2em] uppercase text-gray-800 mb-4">Working Hours</h4>
                                <div className="space-y-2 text-sm text-gray-600 font-light">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span>9:00 AM - 7:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span>10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span>By appointment</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-200">
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href={directionsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white hover:bg-gray-800 transition-all text-sm tracking-[0.2em] uppercase rounded-full"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        Get Directions
                                    </a>
                                    <a
                                        href="https://instagram.com/xsquad"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-black hover:bg-black hover:text-white transition-all text-sm tracking-[0.2em] uppercase rounded-full"
                                    >
                                        <InstagramIcon />
                                        Follow Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}