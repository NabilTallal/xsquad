// components/StatsStrip.js
'use client';

import { useState, useEffect, useRef } from 'react';

export default function StatsStrip() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            });
        }, { threshold: 0.3 });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const stats = [
        { number: 200, label: 'Projects', icon: '🎬' },
        { number: 40, label: 'Satisfied Clients', icon: '⭐' },
        { number: 12, label: 'Awards', icon: '🏆' },
        { number: 8, label: 'Countries', icon: '🌍' },
    ];

    return (
        <section ref={sectionRef} className="py-12 md:py-16 px-4 bg-gray-50 border-y border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-3xl md:text-4xl font-light text-black mb-1">
                                {isVisible ? (
                                    <span className="inline-block">
                                        <CountUp end={stat.number} duration={2000} />
                                        <span className="text-gray-400">+</span>
                                    </span>
                                ) : (
                                    <span>0+</span>
                                )}
                            </div>
                            <p className="text-xs md:text-sm text-gray-400 tracking-[0.2em] uppercase">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// CountUp component
function CountUp({ end, duration }) {
    const [count, setCount] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (end === 0) return;
        setIsAnimating(true);
        let startTime = null;
        const startValue = 0;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.floor(eased * end);
            setCount(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(end);
                setIsAnimating(false);
            }
        };

        requestAnimationFrame(animate);
    }, [end, duration]);

    return <span>{count}</span>;
}