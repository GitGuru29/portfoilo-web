import React from 'react';
import usePageReveal from '../utils/usePageReveal';
import { badgesData } from '../data/badges';

export default function BadgesOverlay() {
    const containerRef = usePageReveal({ selector: '.badge-card', y: 30, scale: 0.97, stagger: 0.08 });

    return (
        <section id="badges" ref={containerRef} className="w-full flex flex-col relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                {badgesData.map((badge, index) => (
                    <a
                        key={index}
                        href={badge.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Google Dev"
                        className="badge-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] hover:border-[rgba(0,245,255,0.40)] bg-[rgba(10,11,15,0.60)] hover:bg-[rgba(10,11,15,0.90)] flex flex-col h-full transition-all duration-300 group relative overflow-hidden will-change-transform hover:-translate-y-1 backdrop-blur-md shadow-xl no-underline cursor-pointer"
                    >
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[rgba(0,245,255,0.08)] font-mono text-[9px] uppercase tracking-[0.2em] text-graphite">
                            <span>HONOR // 0{index + 1}</span>
                            <span className="text-[var(--color-accent)] font-bold group-hover:translate-x-0.5 transition-transform">VERIFY ↗</span>
                        </div>

                        <div className="flex justify-between items-start mb-4">
                            <div className="w-16 h-16 p-2 rounded-xl bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--color-accent)]/50">
                                <img src={badge.image} alt={badge.title} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-[10px] font-mono text-graphite uppercase text-right ml-2 mt-1">{badge.date}</span>
                        </div>

                        <h3
                            className="text-base font-bold text-[var(--color-ink)] mb-2 leading-snug transition-colors duration-300 group-hover:text-[var(--color-accent)]"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                            {badge.title}
                        </h3>

                        <p className="text-graphite font-sans text-xs leading-relaxed flex-grow">
                            {badge.description}
                        </p>
                    </a>
                ))}
            </div>
        </section>
    );
}
