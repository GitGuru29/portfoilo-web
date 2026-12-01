import React, { useEffect, useState } from 'react';
import {
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from 'framer-motion';
import { CHAPTERS } from './data';

export const EASE = [0.16, 1, 0.3, 1];

export function goTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─────────────────────────────────────────────────────────────
   REVEAL — one quiet entrance, used sparingly
   ───────────────────────────────────────────────────────────── */
export function Reveal({ children, className = '', delay = 0, y = 22, amount = 0.15, ...rest }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount }}
            transition={{ duration: 0.7, delay, ease: EASE }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

/* ─────────────────────────────────────────────────────────────
   MASKED LINE — a single typographic reveal
   ───────────────────────────────────────────────────────────── */
export function MaskedLine({ children, className = '', delay = 0, direction = 'left' }) {
    const from = direction === 'right' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
    return (
        <motion.span
            className={`ml-mask ${className}`}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
        >
            <motion.span
                className="ml-mask__inner"
                variants={{
                    hidden: { clipPath: from, y: 14 },
                    show: { clipPath: 'inset(0 0% 0 0)', y: 0 },
                }}
                transition={{ duration: 0.9, delay, ease: EASE }}
            >
                {children}
            </motion.span>
        </motion.span>
    );
}

/* ─────────────────────────────────────────────────────────────
   CHROME — slim progress, quiet header, chapter rail
   ───────────────────────────────────────────────────────────── */
export function Chrome({ activeChapter }) {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 34, restDelta: 0.001 });
    const [pct, setPct] = useState(0);
    const [condensed, setCondensed] = useState(false);

    useMotionValueEvent(scrollYProgress, 'change', (v) => setPct(Math.round(v * 100)));

    useEffect(() => {
        const onScroll = () => setCondensed(window.scrollY > 80);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = [
        { id: 'about', label: 'Profile' },
        { id: 'work', label: 'Work' },
        { id: 'index', label: 'Index' },
        { id: 'craft', label: 'Craft' },
        { id: 'timeline', label: 'Record' },
        { id: 'contact', label: 'Contact' },
    ];

    return (
        <>
            <div className="ml-progress" aria-hidden="true">
                <motion.div className="ml-progress__fill" style={{ scaleX }} />
            </div>

            <header className={`ml-header ${condensed ? 'is-condensed' : ''}`}>
                <button className="ml-brand" onClick={() => goTo('top')} aria-label="Back to top" data-cursor>
                    <span className="ml-brand__sigil" aria-hidden="true"><i /><i /><i /></span>
                    <span className="ml-brand__name">SILUNA NUSAL</span>
                    <span className="ml-brand__vol ml-mono">VOL. 01</span>
                </button>

                <nav className="ml-nav" aria-label="Primary">
                    {links.map((link) => (
                        <button key={link.id} onClick={() => goTo(link.id)} data-cursor>{link.label}</button>
                    ))}
                </nav>

                <button className="ml-header__cta" onClick={() => goTo('contact')} data-cursor>
                    <span>GET IN TOUCH</span>
                    <span className="ml-header__cta-arrow" aria-hidden="true">↗</span>
                </button>
            </header>

            <aside className="ml-rail" aria-label="Chapters">
                <span className="ml-rail__label ml-mono">CHAPTERS — 2026</span>
                <div className="ml-rail__ticks">
                    {CHAPTERS.map((chapter) => (
                        <button
                            key={chapter.id}
                            className={`ml-rail__tick ${activeChapter === chapter.id ? 'is-active' : ''}`}
                            onClick={() => goTo(chapter.id)}
                            aria-label={`Go to ${chapter.label}`}
                            data-cursor
                        >
                            <span className="ml-rail__num ml-mono">{chapter.n}</span>
                            <span className="ml-rail__line" />
                        </button>
                    ))}
                </div>
                <span className="ml-rail__label ml-mono">{String(pct).padStart(2, '0')}%</span>
            </aside>

            <div className="ml-readout ml-mono" aria-hidden="true">
                <span className="ml-readout__dot" />
                SCROLL POSITION&nbsp; / &nbsp;{String(pct).padStart(3, '0')}
            </div>
        </>
    );
}

/* ─────────────────────────────────────────────────────────────
   GLYPH — a restrained marker for each index row
   ───────────────────────────────────────────────────────────── */
export function PatternGlyph({ kind = 0 }) {
    return (
        <span className="ml-glyph" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
                {kind === 0 && <><path d="M4 8H28" stroke="currentColor" strokeWidth="1.2" /><path d="M9 16H28" stroke="currentColor" strokeWidth="1.2" opacity=".55" /><path d="M15 24H28" stroke="currentColor" strokeWidth="1.2" opacity=".3" /></>}
                {kind === 1 && <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />}
                {kind === 2 && <><rect x="6" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1" opacity=".35" /><path d="M6 26V6H26" stroke="currentColor" strokeWidth="1.2" /></>}
                {kind === 3 && <><path d="M4 16H28" stroke="currentColor" strokeWidth="1" opacity=".3" /><circle cx="16" cy="16" r="3" fill="currentColor" /></>}
            </svg>
        </span>
    );
}

