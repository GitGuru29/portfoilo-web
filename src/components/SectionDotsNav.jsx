import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { scrollToSection } from '../utils/scrollToSection';

const CHAPTERS = [
    { id: 'hero', num: '00', label: 'Identity', hue: 190, sat: '95%', lum: '50%' },
    { id: 'projects', num: '01', label: 'Systems', hue: 190, sat: '95%', lum: '50%' },
    { id: 'timeline', num: '02', label: 'Build Log', hue: 210, sat: '95%', lum: '55%' },
    { id: 'skills', num: '03', label: 'Stack Matrix', hue: 275, sat: '85%', lum: '60%' },
    { id: 'github', num: '04', label: 'GitHub Skyline', hue: 160, sat: '90%', lum: '45%' },
    { id: 'research', num: '05', label: 'Active R&D', hue: 275, sat: '85%', lum: '60%' },
    { id: 'recognition', num: '06', label: 'Honors', hue: 45, sat: '95%', lum: '50%' },
    { id: 'testimonials', num: '07', label: 'Voices', hue: 325, sat: '85%', lum: '55%' },
    { id: 'contact', num: '08', label: 'Secure Channel', hue: 190, sat: '95%', lum: '50%' },
    { id: 'colophon', num: '09', label: 'Architecture', hue: 210, sat: '60%', lum: '45%' },
];

export default function SectionDotsNav() {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -30% 0px',
            threshold: 0.1,
        };

        const handleIntersect = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, observerOptions);

        CHAPTERS.forEach(({ id }) => {
            const el = document.getElementById(id);
            // "recognition" is the chapter container for badges
            if (id === 'recognition') {
                const cel = document.getElementById('badges') || document.getElementById('recognition');
                if (cel) observer.observe(cel);
                return;
            }
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Map active section back to a chapter
    const activeChapter = (() => {
        if (activeSection === 'badges') return 'recognition';
        return activeSection;
    })();

    const goToChapter = (id) => {
        scrollToSection(id);
    };

    if (typeof document === 'undefined') return null;

    return createPortal(
        <aside aria-label="Chapter Navigation" className="chapter-rail">
            {CHAPTERS.map(({ id, num, label, hue, sat, lum }, index) => {
                const isActive = activeChapter === id;
                const ink = `hsl(${hue} ${sat} ${lum})`;
                return (
                    <button
                        key={id}
                        onClick={() => goToChapter(id)}
                        className="chapter-rail__dot group focus:outline-none cursor-pointer"
                        style={isActive ? { borderColor: 'transparent' } : undefined}
                        aria-label={`Chapter ${num} — ${label}`}
                        aria-current={isActive ? 'true' : undefined}
                    >
                        <span className="chapter-rail__tip">
                            <span className="text-accent font-mono mr-1.5">{num}.</span>
                            {label}
                        </span>
                        <span
                            className={`block transition-all duration-300 ${
                                isActive ? 'w-2.5 h-2.5 skew-x-[-12deg]' : 'w-1.5 h-1.5 group-hover:scale-125'
                            }`}
                            style={{
                                background: isActive
                                    ? `linear-gradient(135deg, hsl(${hue} ${sat} ${lum}), hsl(${(hue + 40) % 360} ${sat} ${Number(lum) + 12}%) 55%, hsl(${hue} ${sat} 34%))`
                                    : `hsl(${hue} 30% 40% / 0.7)`,
                                boxShadow: isActive ? `0 0 10px ${ink}, 0 0 22px ${ink}55` : undefined,
                            }}
                        />
                    </button>
                );
            })}
        </aside>,
        document.body
    );
}