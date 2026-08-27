// components/InstagramFeed.js
import Image from 'next/image';
import { useState } from 'react';

export default function InstagramFeed() {
    const [activeTab, setActiveTab] = useState('all');

    const feed = [
        { id: 1, image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=600&h=600&fit=crop', type: 'photo' },
        { id: 2, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop', type: 'reel' },
        { id: 3, image: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=600&h=600&fit=crop', type: 'photo' },
        { id: 4, image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=600&fit=crop', type: 'reel' },
        { id: 5, image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop', type: 'photo' },
        { id: 6, image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=600&fit=crop', type: 'reel' },
        { id: 7, image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&h=600&fit=crop', type: 'photo' },
        { id: 8, image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=600&fit=crop', type: 'reel' },
    ];

    const filteredFeed = activeTab === 'all'
        ? feed
        : feed.filter(item => item.type === activeTab);

    return (
        <section id="instagram" className="py-24 px-4 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-xs tracking-[0.3em] uppercase text-white/30 block mb-2">Instagram</span>
                    <h2 className="text-5xl md:text-6xl font-light text-white tracking-tight">
                        Latest <span className="font-medium">Feed</span>
                    </h2>
                    <div className="w-16 h-px bg-white/10 mx-auto mt-6"></div>
                    <p className="text-white/30 text-sm tracking-[0.2em] uppercase mt-4">Follow @studio</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-12">
                    {['all', 'photo', 'reel'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 text-sm tracking-[0.15em] uppercase transition-all duration-500 rounded-full ${
                                activeTab === tab
                                    ? 'bg-white text-black shadow-xl shadow-white/10 scale-105'
                                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80 border border-white/10'
                            }`}
                        >
                            {tab === 'all' ? 'All' : tab === 'photo' ? 'Photos' : 'Reels'}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {filteredFeed.map((item) => (
                        <a
                            key={item.id}
                            href="https://instagram.com/studio"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden rounded-2xl bg-white/5"
                        >
                            <div className="aspect-square relative">
                                <Image
                                    src={item.image}
                                    alt="Instagram post"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                                <div className="text-center text-white">
                                    {item.type === 'reel' && (
                                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            </svg>
                                            <span className="text-xs tracking-[0.2em] uppercase">Reel</span>
                                        </div>
                                    )}
                                    {item.type === 'photo' && (
                                        <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                                            <span className="text-xs tracking-[0.2em] uppercase">Photo</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* View All */}
                <div className="text-center mt-12">
                    <a
                        href="https://instagram.com/studio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 px-8 py-3 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm tracking-[0.2em] uppercase rounded-full"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                        </svg>
                        View All on Instagram
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}