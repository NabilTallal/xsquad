// components/CinematicMarquee.js
'use client';

const filmItems = [
    'Cinematography', 'Direction', 'Film Editing', 'Visual Storytelling',
    'Production', 'Photography', 'Color Grading', 'Sound Design',
    'Wedding Films', 'Commercial', 'Documentary', 'Brand Story',
];

export default function CinematicMarquee() {
    return (
        <div className="relative py-6 bg-white border-y border-gray-100 overflow-hidden">
            {/* Top line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

            {/* Bottom line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

            {/* Corner brackets */}
            <div className="absolute top-2 left-4 w-4 h-4 border-t-2 border-l-2 border-gray-300"></div>
            <div className="absolute top-2 right-4 w-4 h-4 border-t-2 border-r-2 border-gray-300"></div>
            <div className="absolute bottom-2 left-4 w-4 h-4 border-b-2 border-l-2 border-gray-300"></div>
            <div className="absolute bottom-2 right-4 w-4 h-4 border-b-2 border-r-2 border-gray-300"></div>

            {/* Auto-scrolling container */}
            <div className="overflow-hidden">
                <div className="inline-flex gap-8 animate-marquee whitespace-nowrap">
                    {/* Triple the items for seamless loop */}
                    {[...filmItems, ...filmItems, ...filmItems].map((item, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center gap-3"
                        >
                            {/* Film count marker */}
                            <span className="text-[10px] text-gray-400 font-mono tracking-wider">
                                {String((index % filmItems.length) + 1).padStart(2, '0')}
                            </span>

                            <span className="text-sm md:text-base font-light text-gray-800 tracking-[0.15em] uppercase">
                                {item}
                            </span>

                            <span className="w-px h-4 bg-gray-200"></span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gradient fades */}
            <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

            {/* Pause/play hint */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-gray-300 tracking-[0.2em] uppercase pointer-events-none opacity-50">
                Hover to pause
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee 25s linear infinite;
                    width: max-content;
                }
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
}