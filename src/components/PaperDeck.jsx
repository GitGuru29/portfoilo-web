import React, { useEffect, useRef } from 'react';
import { scrollToSection } from '../utils/scrollToSection';

/**
 * PaperDeck — Monolithic brand deck.
 *
 * Each child is a <PaperPage> styled as a high-tech glass slab with neon accents.
 */
export default function PaperDeck({ children }) {
    const stackRef = useRef(null);
    const pageIds = React.Children.toArray(children)
        .map((child) => (React.isValidElement(child) ? child.props.id : null))
        .filter(Boolean);

    useEffect(() => {
        const onGoto = (event) => {
            if (event.detail && event.detail.id) scrollToSection(event.detail.id);
        };
        window.addEventListener('paper-deck:goto', onGoto);
        return () => window.removeEventListener('paper-deck:goto', onGoto);
    }, []);

    return (
        <main id="folio" className="paper-deck relative z-10 w-full overflow-hidden">
            <div className="paper-deck__viewport w-full">
                <div ref={stackRef} className="paper-deck__stack flex flex-col gap-12 sm:gap-16 w-full">
                    {React.Children.map(children, (child, idx) => {
                        if (!React.isValidElement(child)) return child;
                        return React.cloneElement(child, {
                            pageIndex: idx,
                            isCurrent: true,
                            hasNext: idx < pageIds.length - 1,
                            hasPrev: idx > 0,
                            onNextPage: () => scrollToSection(pageIds[idx + 1]),
                            onPrevPage: () => scrollToSection(pageIds[idx - 1]),
                        });
                    })}
                </div>
            </div>
        </main>
    );
}

/**
 * PaperPage — monolithic high-tech chapter sheet.
 */
export function PaperPage({
    id,
    chapter = '01',
    title = '',
    kicker = '',
    lede = '',
    watermark = '',
    bare = false,
    variant = 'poster',
    banner = null,
    className = '',
    children,
    pageIndex = 0,
    hasNext = false,
    hasPrev = false,
    onNextPage,
    onPrevPage,
}) {
    if (bare) {
        return (
            <article
                id={id}
                data-paper-page
                data-chapter={chapter}
                className={`w-full relative ${className}`}
            >
                <div className="w-full">
                    {children}
                </div>
            </article>
        );
    }

    const nextFolioNum = String(parseInt(chapter, 10) + 1).padStart(2, '0');
    const prevFolioNum = String(Math.max(0, parseInt(chapter, 10) - 1)).padStart(2, '0');

    return (
        <article
            id={id}
            data-paper-page
            data-chapter={chapter}
            className={`w-full relative px-4 sm:px-6 md:px-10 py-10 md:py-16 ${className}`}
            style={{
                borderTop: '1px solid rgba(0, 245, 255, 0.08)',
                background: 'linear-gradient(180deg, rgba(10, 11, 15, 0.3) 0%, rgba(5, 5, 8, 0.6) 100%)',
            }}
        >
            {/* Header strip */}
            <header className="relative z-10 mx-auto w-full max-w-[88rem] mb-8 md:mb-12">
                <div className="flex flex-col gap-4">
                    {/* Top index row */}
                    <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'rgba(0, 245, 255, 0.10)' }}>
                        <div className="flex items-center gap-3">
                            <span
                                className="font-mono text-[10px] tracking-[0.24em] uppercase font-bold px-2 py-0.5 rounded"
                                style={{
                                    background: 'rgba(0, 245, 255, 0.08)',
                                    color: 'var(--color-accent)',
                                    border: '1px solid rgba(0, 245, 255, 0.20)',
                                }}
                            >
                                CHAPTER // {chapter}
                            </span>
                            {kicker && (
                                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold hidden sm:inline">
                                    {kicker}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="font-mono text-[9px] tracking-widest uppercase text-graphite">
                                STATUS // NOMINAL
                            </span>
                        </div>
                    </div>

                    {/* Headline and lede */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pt-1">
                        <div>
                            <h2
                                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
                                style={{
                                    fontFamily: "'Syne', 'Space Grotesk', system-ui, sans-serif",
                                    color: 'var(--color-ink)',
                                }}
                            >
                                {title}
                            </h2>
                        </div>
                        {lede && (
                            <p
                                className="max-w-xl text-xs sm:text-sm font-sans leading-relaxed md:text-right"
                                style={{ color: 'var(--color-graphite)' }}
                            >
                                {lede}
                            </p>
                        )}
                    </div>
                </div>
            </header>

            {/* Content body */}
            <div className="relative z-10 mx-auto w-full max-w-[88rem]">
                {children}
            </div>

            {/* Folio navigation footer */}
            <footer
                className="relative z-10 mx-auto w-full max-w-[88rem] mt-12 md:mt-16 pt-4 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase"
                style={{
                    borderTop: '1px solid rgba(0, 245, 255, 0.08)',
                    color: 'var(--color-graphite)',
                }}
            >
                <div className="flex items-center gap-3">
                    {hasPrev && (
                        <button
                            type="button"
                            onClick={onPrevPage}
                            className="hover:text-[var(--color-accent)] flex items-center gap-1.5 cursor-pointer font-bold transition-colors"
                        >
                            <span style={{ color: 'var(--color-accent)' }}>←</span> CHAPTER {prevFolioNum}
                        </button>
                    )}
                    <span className="hidden sm:inline opacity-60">SILUNA.SYS // PROTOCOL 2026</span>
                </div>

                <span style={{ color: 'var(--color-accent)' }} className="font-semibold">
                    {chapter} · {title}
                </span>

                <div className="flex items-center gap-3">
                    {hasNext && (
                        <button
                            type="button"
                            onClick={onNextPage}
                            className="hover:text-[var(--color-accent)] flex items-center gap-1.5 cursor-pointer font-bold transition-colors"
                        >
                            CHAPTER {nextFolioNum} <span style={{ color: 'var(--color-accent)' }}>→</span>
                        </button>
                    )}
                </div>
            </footer>
        </article>
    );
}
