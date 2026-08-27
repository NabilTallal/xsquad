// components/About.js
import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="py-24 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 md:order-1">
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100">
                            <Image
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
                                alt="Studio"
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover"
                            />
                        </div>
                        {/* Floating badge */}
                        <div className="absolute -bottom-6 -right-6 bg-black text-white px-6 py-4 rounded-2xl shadow-2xl">
                            <p className="text-2xl font-light">10+</p>
                            <p className="text-[8px] tracking-[0.2em] uppercase text-white/50">Years</p>
                        </div>
                    </div>

                    <div className="order-1 md:order-2 space-y-6">
                        <span className="text-xs tracking-[0.3em] uppercase text-gray-400 block">About</span>
                        <h2 className="text-5xl md:text-6xl font-light text-black tracking-tight">
                            The Art of <span className="font-medium">Seeing</span>
                        </h2>
                        <div className="w-12 h-px bg-black/10"></div>

                        <p className="text-gray-600 text-lg font-light leading-relaxed">
                            A visual journey through contrast, texture, and timeless aesthetics.
                            Every image tells a story in monochrome.
                        </p>

                        <p className="text-gray-400 font-light leading-relaxed">
                            We strip away color to reveal the essential: texture, contrast,
                            emotion, and light.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <a
                                href="https://instagram.com/studio"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 px-6 py-3 bg-black text-white hover:bg-gray-800 transition-all duration-300 text-sm tracking-[0.2em] uppercase rounded-full hover:-translate-y-1 hover:shadow-xl"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                                </svg>
                                Instagram
                            </a>
                            <a
                                href="https://wa.me/34900123456"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-black hover:bg-black hover:text-white transition-all duration-300 text-sm tracking-[0.2em] uppercase rounded-full hover:-translate-y-1 hover:shadow-xl"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}