// components/Gallery.js
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

const categories = [
    { name: 'All', value: 'all' },
    { name: 'Street', value: 'street' },
    { name: 'Portrait', value: 'portrait' },
    { name: 'Architecture', value: 'architecture' },
    { name: 'Landscape', value: 'landscape' },
    { name: 'Documentary', value: 'documentary' }
];

const photos = [
    { id: 1, title: 'Urban Solitude', category: 'Street', image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&h=1000&fit=crop' },
    { id: 2, title: 'Ethereal Portrait', category: 'Portrait', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop' },
    { id: 3, title: 'Geometric Harmony', category: 'Architecture', image: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=800&h=1000&fit=crop' },
    { id: 4, title: 'Mist & Mountains', category: 'Landscape', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=1000&fit=crop' },
    { id: 5, title: 'The Craft', category: 'Documentary', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=1000&fit=crop' },
    { id: 6, title: 'Infinite Horizon', category: 'Landscape', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=1000&fit=crop' },
    { id: 7, title: 'Urban Pulse', category: 'Street', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=1000&fit=crop' },
    { id: 8, title: 'Silent Reflection', category: 'Portrait', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop' },
    { id: 9, title: 'Concrete Poetry', category: 'Architecture', image: 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800&h=1000&fit=crop' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [visibleCount, setVisibleCount] = useState(6);
    const sectionRef = useRef(null);

    const filteredPhotos = activeCategory === 'all'
        ? photos
        : photos.filter(photo => photo.category.toLowerCase() === activeCategory);

    const visiblePhotos = filteredPhotos.slice(0, visibleCount);
    const hasMore = visibleCount < filteredPhotos.length;

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.gallery-item').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, [visiblePhotos]);

    return (
        <section id="work" ref={sectionRef} className="py-24 px-4 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-xs tracking-[0.3em] uppercase text-gray-400 block mb-2">Portfolio</span>
                    <h2 className="text-5xl md:text-6xl font-light text-black tracking-tight">
                        Selected <span className="font-medium">Works</span>
                    </h2>
                    <div className="w-16 h-px bg-black/10 mx-auto mt-6"></div>
                    <p className="text-gray-400 text-sm tracking-[0.2em] uppercase mt-4">Curated with intention</p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category.value}
                            onClick={() => {
                                setActiveCategory(category.value);
                                setVisibleCount(6);
                            }}
                            className={`px-8 py-3 text-sm tracking-[0.15em] uppercase transition-all duration-500 rounded-full ${
                                activeCategory === category.value
                                    ? 'bg-black text-white shadow-xl shadow-black/10 scale-105'
                                    : 'bg-transparent text-gray-500 hover:text-black hover:bg-gray-100'
                            }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visiblePhotos.map((photo, index) => (
                        <div
                            key={photo.id}
                            className="gallery-item group relative overflow-hidden bg-gray-100 rounded-2xl opacity-0 translate-y-8 transition-all duration-700"
                            style={{ transitionDelay: `${index * 80}ms` }}
                        >
                            <div className="aspect-[4/5] relative">
                                <Image
                                    src={photo.image}
                                    alt={photo.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                {/* Glass overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/60">{photo.category}</span>
                                    <h3 className="text-2xl font-light text-white mt-1">{photo.title}</h3>
                                    <div className="w-8 h-px bg-white/30 mt-4"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                {hasMore && (
                    <div className="text-center mt-12">
                        <button
                            onClick={() => setVisibleCount(prev => prev + 3)}
                            className="group inline-flex items-center gap-3 px-8 py-3 border border-black/20 text-black hover:bg-black hover:text-white transition-all duration-300 text-sm tracking-[0.2em] uppercase rounded-full"
                        >
                            Load More
                            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}