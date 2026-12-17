import React, { useEffect, useRef, useState } from 'react';
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from 'framer-motion';
import { CHAPTERS } from './data';
import {
    MAINTENANCE_CONFIG,
    MAINTENANCE_EVENT_NAME,
} from '../data/maintenanceConfig';
import { fetchGlobalMaintenanceState } from '../services/githubMaintenanceService';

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
   MAINTENANCE BANNER — worldwide live status that visitors can quit
   ───────────────────────────────────────────────────────────── */
const DISMISS_KEY = 'siluna_maintenance_banner_dismissed_ver';

function formatCountdown(targetIso, nowMs) {
    if (!targetIso) return null;
    const targetMs = new Date(targetIso).getTime();
    if (Number.isNaN(targetMs)) return null;

    const diff = targetMs - nowMs;
    if (diff <= 0) {
        return { expired: true, text: '00:00:00' };
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    const pad = (n) => String(n).padStart(2, '0');
    const clock = `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
    return {
        expired: false,
        text: days > 0 ? `${days}D ${clock}` : clock,
    };
}

export function MaintenanceBanner() {
    const barRef = useRef(null);
    const [bannerState, setBannerState] = useState({
        active: Boolean(MAINTENANCE_CONFIG.enabled),
        badge: MAINTENANCE_CONFIG.badge,
        headline: MAINTENANCE_CONFIG.headline,
        message: MAINTENANCE_CONFIG.message,
        targetIso: MAINTENANCE_CONFIG.targetIso,
        updatedAt: 'default',
    });
    const [nowMs, setNowMs] = useState(() => Date.now());
    const [dismissedVer, setDismissedVer] = useState(() => {
        if (typeof window === 'undefined') return '';
        try {
            return sessionStorage.getItem(DISMISS_KEY) || '';
        } catch {
            return '';
        }
    });

    const isDismissedForCurrentRun =
        Boolean(dismissedVer) && dismissedVer === String(bannerState.updatedAt || 'static');
    const visible = bannerState.active && !isDismissedForCurrentRun;
    const targetIso = bannerState.targetIso || MAINTENANCE_CONFIG.targetIso;
    const countdown = formatCountdown(targetIso, nowMs);

    useEffect(() => {
        if (!visible || !targetIso) return;
        setNowMs(Date.now());
        const tick = setInterval(() => setNowMs(Date.now()), 1000);
        return () => clearInterval(tick);
    }, [visible, targetIso]);

    useEffect(() => {
        let alive = true;

        const pullRemote = async () => {
            const remote = await fetchGlobalMaintenanceState();
            if (!alive || !remote) return;
            setBannerState(remote);
        };

        pullRemote();

        const onLocalEvent = (e) => {
            if (e.detail && typeof e.detail.active === 'boolean') {
                setBannerState((prev) => ({ ...prev, ...e.detail }));
                if (e.detail.active) {
                    setDismissedVer('');
                    try { sessionStorage.removeItem(DISMISS_KEY); } catch {}
                }
            } else {
                pullRemote();
            }
        };

        const onVisibility = () => {
            if (document.visibilityState === 'visible') pullRemote();
        };

        window.addEventListener(MAINTENANCE_EVENT_NAME, onLocalEvent);
        document.addEventListener('visibilitychange', onVisibility);
        const timer = setInterval(pullRemote, 45000);

        return () => {
            alive = false;
            window.removeEventListener(MAINTENANCE_EVENT_NAME, onLocalEvent);
            document.removeEventListener('visibilitychange', onVisibility);
            clearInterval(timer);
        };
    }, []);

    useEffect(() => {
        const updateOffset = () => {
            const h = visible && barRef.current ? barRef.current.offsetHeight : 0;
            document.documentElement.style.setProperty('--ml-banner-h', `${h}px`);
        };
        updateOffset();

        let ro;
        if (visible && barRef.current && typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(updateOffset);
            ro.observe(barRef.current);
        }

        window.addEventListener('resize', updateOffset);
        return () => {
            if (ro) ro.disconnect();
            window.removeEventListener('resize', updateOffset);
            document.documentElement.style.setProperty('--ml-banner-h', '0px');
        };
    }, [visible, bannerState.headline, bannerState.message]);

    const handleQuit = () => {
        const ver = String(bannerState.updatedAt || 'static');
        setDismissedVer(ver);
        try { sessionStorage.setItem(DISMISS_KEY, ver); } catch {}
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    ref={barRef}
                    role="status"
                    aria-live="polite"
                    className="ml-banner"
                    initial={{ y: -44, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -44, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                >
                    <div className="ml-banner__inner">
                        <div className="ml-banner__head">
                            <span className="ml-banner__dot" aria-hidden="true" />
                            <span className="ml-banner__badge ml-mono">
                                {bannerState.badge || MAINTENANCE_CONFIG.badge}
                            </span>
                        </div>

                        <p className="ml-banner__msg">
                            <strong>{bannerState.headline || MAINTENANCE_CONFIG.headline}:</strong>{' '}
                            <span>{bannerState.message || MAINTENANCE_CONFIG.message}</span>
                        </p>

                        <div className="ml-banner__right">
                            {countdown && (
                                <div
                                    aria-live="off"
                                    className={`ml-banner__timer ml-mono ${countdown.expired ? 'is-due' : ''}`}
                                    aria-label={countdown.expired ? 'Deploy window reached' : `Time remaining ${countdown.text}`}
                                >
                                    <svg className="ml-banner__clock" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                        <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
                                        <path d="M8 4.4V8L10.4 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="ml-banner__timer-label">
                                        {countdown.expired ? 'DEPLOY' : 'FIX IN'}
                                    </span>
                                    <span className="ml-banner__timer-val">
                                        {countdown.expired ? 'ANY SEC' : countdown.text}
                                    </span>
                                </div>
                            )}

                            {MAINTENANCE_CONFIG.allowDismiss && (
                                <button
                                    type="button"
                                    onClick={handleQuit}
                                    className="ml-banner__quit ml-mono"
                                    aria-label="Dismiss maintenance banner"
                                    data-cursor
                                >
                                    <span>QUIT</span>
                                    <span aria-hidden="true">×</span>
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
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
            <MaintenanceBanner />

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

