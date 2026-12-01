import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import useStore from '../store/useStore';
import { EDITION_PRESETS } from '../App';
import { Terminal, Volume2, VolumeX, Calendar } from 'lucide-react';
import { playClickSound } from '../utils/soundFX';
import { scrollToSection } from '../utils/scrollToSection';

// Magnetic nav item — pulls toward cursor, dock-magnify on hover
function DockItem({ href, num, active, children, onClick, external }) {
    const ref = useRef(null);
    const raf = useRef(null);

    const handleMouseMove = useCallback((e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.18;
        const dy = (e.clientY - cy) * 0.18;
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() => {
            if (ref.current) ref.current.style.transform = `translate(${dx}px,${dy}px)`;
        });
    }, []);

    const handleMouseLeave = useCallback(() => {
        cancelAnimationFrame(raf.current);
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    }, []);

    if (external) {
        return (
            <a
                ref={ref}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="text-[11px] font-mono font-semibold text-current opacity-70 hover:opacity-100 transition-all duration-200 uppercase tracking-[0.18em] inline-block"
            >
                {children}
            </a>
        );
    }

    return (
        <a
            ref={ref}
            href={href}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`group relative text-[11px] font-mono font-semibold uppercase tracking-[0.18em] inline-flex flex-col items-center gap-0.5 transition-all duration-200 py-1 px-0.5 ${
                active ? 'text-[var(--color-accent)]' : 'text-[var(--color-graphite)] hover:text-[var(--color-ink)]'
            }`}
        >
            {num && (
                <span className={`text-[7px] font-mono transition-colors ${active ? 'opacity-60' : 'opacity-30 group-hover:opacity-50'}`}>
                    {num}
                </span>
            )}
            <span>{children}</span>
            {/* Active glow dot */}
            {active && (
                <span
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: 'var(--color-accent)', boxShadow: '0 0 6px var(--color-accent)' }}
                />
            )}
        </a>
    );
}

const EDITION_ORDER = ['monolith', 'plasma', 'aurora', 'magma', 'chrome', 'phosphor', 'studio', 'cyber', 'cobalt', 'violet'];

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeNav, setActiveNav] = useState('home');
    const location = useLocation();
    const navigate = useNavigate();
    const navRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const lastY = useRef(0);

    const toggleTerminal = useStore((s) => s.toggleTerminal);
    const isTerminalOpen = useStore((s) => s.isTerminalOpen);
    const accentTheme = useStore((s) => s.accentTheme);
    const soundEnabled = useStore((s) => s.soundEnabled);
    const setMeetingModalOpen = useStore((s) => s.setMeetingModalOpen);

    const activePreset = EDITION_PRESETS[accentTheme] || EDITION_PRESETS.plasma;

    // Entrance animation
    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -80, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.1 }
        );
    }, []);

    // Scroll: active section + hide/show on direction
    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY;
                setScrolled(y > 60);
                // Hide on scroll down past 200, show on scroll up
                if (y > 200) {
                    setHidden(y > lastY.current + 4);
                } else {
                    setHidden(false);
                }
                lastY.current = y;

                // Active section detection
                const sections = ['contact', 'testimonials', 'recognition', 'research', 'github', 'skills', 'timeline', 'projects', 'hero'];
                const threshold = window.innerHeight * 0.42;
                for (const s of sections) {
                    const el = document.getElementById(s);
                    if (el && el.getBoundingClientRect().top <= threshold) {
                        setActiveNav(s === 'hero' ? 'home' : s);
                        break;
                    }
                }
                ticking = false;
            });
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Animate mobile menu
    useEffect(() => {
        if (!mobileMenuRef.current) return;
        gsap.fromTo(mobileMenuRef.current,
            { opacity: 0, y: -12 },
            { opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -12, duration: 0.25, ease: 'power2.out' }
        );
    }, [menuOpen]);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        setMenuOpen(false);
        setActiveNav(id);
        const targetId = id === 'home' ? 'hero' : id;
        const doScroll = () => scrollToSection(targetId);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(doScroll, 150);
        } else {
            doScroll();
        }
    };

    const cycleEdition = () => {
        const current = useStore.getState().accentTheme;
        const idx = EDITION_ORDER.indexOf(current);
        const next = EDITION_ORDER[(idx + 1) % EDITION_ORDER.length];
        useStore.getState().setAccentTheme(next);
        playClickSound(useStore.getState().soundEnabled);
    };

    const navLinks = [
        { label: 'Home', id: 'home', num: '00' },
        { label: 'Work', id: 'projects', num: '01' },
        { label: 'Log', id: 'timeline', num: '02' },
        { label: 'Stack', id: 'skills', num: '03' },
        { label: 'GitHub', id: 'github', num: '04' },
        { label: 'R&D', id: 'research', num: '05' },
        { label: 'Voices', id: 'testimonials', num: '07' },
        { label: 'Contact', id: 'contact', num: '08' },
    ];

    return (
        <>
            <header
                ref={navRef}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform ${
                    isTerminalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
            >
                <nav
                    className={`w-full transition-all duration-300 ${
                        scrolled
                            ? 'py-2'
                            : 'py-3'
                    }`}
                    style={{
                        background: scrolled
                            ? 'rgba(5,5,8,0.88)'
                            : 'rgba(5,5,8,0.70)',
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        borderBottom: scrolled
                            ? '1px solid rgba(0,245,255,0.10)'
                            : '1px solid transparent',
                        boxShadow: scrolled
                            ? '0 4px 32px rgba(0,0,0,0.5)'
                            : 'none',
                    }}
                >
                    <div className="max-w-[88rem] mx-auto px-4 md:px-6 flex items-center justify-between gap-4">

                        {/* Brand mark */}
                        <a
                            href="#"
                            onClick={(e) => handleNavClick(e, 'home')}
                            className="group flex items-center gap-2.5 no-underline shrink-0"
                        >
                            <span
                                className="w-7 h-7 flex items-center justify-center font-bold text-xs leading-none transition-all duration-300 group-hover:scale-110"
                                style={{
                                    fontFamily: "'Orbitron', monospace",
                                    background: 'var(--color-accent)',
                                    color: '#050508',
                                    boxShadow: '0 0 14px rgba(0,245,255,0.5)',
                                    borderRadius: '4px',
                                }}
                            >
                                SN
                            </span>
                            <div className="flex flex-col leading-none">
                                <span
                                    className="text-[11px] font-bold tracking-[0.22em] uppercase transition-colors group-hover:text-[var(--color-accent)]"
                                    style={{ fontFamily: "'Orbitron', monospace", color: 'var(--color-ink)' }}
                                >
                                    SILUNA
                                </span>
                                <span className="text-[8px] tracking-[0.16em] uppercase hidden sm:inline" style={{ color: 'var(--color-graphite)', fontFamily: 'monospace' }}>
                                    ARCHITECT · COLOMBO
                                </span>
                            </div>
                        </a>

                        {/* Desktop nav links — floating dock style */}
                        <div className="hidden xl:flex items-center gap-7">
                            {navLinks.map(({ label, id, num }) => (
                                <DockItem
                                    key={id}
                                    href={`#${id}`}
                                    num={num}
                                    active={activeNav === id}
                                    onClick={(e) => handleNavClick(e, id)}
                                >
                                    {label}
                                </DockItem>
                            ))}
                        </div>

                        {/* Medium screens — condensed links */}
                        <div className="hidden md:flex xl:hidden items-center gap-5">
                            {navLinks.filter((_, i) => [0, 1, 2, 3, 7].includes(i)).map(({ label, id, num }) => (
                                <DockItem
                                    key={id}
                                    href={`#${id}`}
                                    num={num}
                                    active={activeNav === id}
                                    onClick={(e) => handleNavClick(e, id)}
                                >
                                    {label}
                                </DockItem>
                            ))}
                        </div>

                        {/* Right actions */}
                        <div className="flex items-center gap-2 shrink-0">

                            {/* Theme cycler */}
                            <button
                                onClick={cycleEdition}
                                title="Cycle Theme"
                                aria-label="Switch Theme"
                                className="flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-mono tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer"
                                style={{
                                    border: '1px solid rgba(0,245,255,0.14)',
                                    background: 'rgba(0,245,255,0.04)',
                                    borderRadius: '100px',
                                    color: 'var(--color-graphite)',
                                }}
                            >
                                <span
                                    className="w-2 h-2 rounded-full inline-block animate-pulse"
                                    style={{ background: activePreset.accent, boxShadow: `0 0 6px ${activePreset.accent}` }}
                                />
                                <span className="hidden sm:inline">{activePreset.label}</span>
                            </button>

                            {/* Sound toggle */}
                            <button
                                onClick={() => {
                                    const current = useStore.getState().soundEnabled;
                                    useStore.getState().toggleSound();
                                    playClickSound(!current);
                                }}
                                title={soundEnabled ? 'Mute' : 'Unmute'}
                                aria-label="Toggle Sound"
                                className="p-2 transition-all duration-200 cursor-pointer"
                                style={{
                                    border: '1px solid rgba(0,245,255,0.10)',
                                    background: 'rgba(0,245,255,0.04)',
                                    borderRadius: '8px',
                                    color: soundEnabled ? 'var(--color-accent)' : 'var(--color-graphite)',
                                }}
                            >
                                {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                            </button>

                            {/* Cmd+K palette trigger */}
                            <button
                                onClick={() => {
                                    useStore.getState().setCommandPaletteOpen(true);
                                    playClickSound(soundEnabled);
                                }}
                                title="Command Palette (⌘K)"
                                aria-label="Open Command Palette"
                                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-mono tracking-widest transition-all duration-200 cursor-pointer"
                                style={{
                                    border: '1px solid rgba(0,245,255,0.10)',
                                    background: 'rgba(0,245,255,0.04)',
                                    borderRadius: '8px',
                                    color: 'var(--color-graphite)',
                                }}
                            >
                                <span style={{ color: 'var(--color-accent)' }}>⌘</span>
                                <span>K</span>
                            </button>

                            {/* Terminal toggle */}
                            <button
                                onClick={toggleTerminal}
                                aria-label="Open terminal"
                                data-cursor="Launch CLI"
                                className="group relative flex items-center gap-2 px-3 py-1.5 transition-all duration-300 cursor-pointer"
                                style={{
                                    border: isTerminalOpen ? '1px solid var(--color-accent)' : '1px solid rgba(0,245,255,0.14)',
                                    background: isTerminalOpen ? 'var(--color-accent)' : 'rgba(0,245,255,0.06)',
                                    borderRadius: '8px',
                                    color: isTerminalOpen ? '#050508' : 'var(--color-ink)',
                                    boxShadow: isTerminalOpen ? '0 0 16px rgba(0,245,255,0.3)' : 'none',
                                }}
                            >
                                <Terminal size={12} />
                                <span className="hidden sm:inline text-[9px] font-mono font-bold tracking-[0.2em] uppercase">
                                    Shell
                                </span>
                                {isTerminalOpen && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                                )}
                            </button>

                            {/* Mobile hamburger */}
                            <button
                                onClick={() => setMenuOpen(v => !v)}
                                aria-label="Toggle menu"
                                aria-expanded={menuOpen}
                                className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 cursor-pointer"
                                style={{
                                    border: '1px solid rgba(0,245,255,0.12)',
                                    background: 'rgba(0,245,255,0.04)',
                                    borderRadius: '8px',
                                }}
                            >
                                <span className={`block w-4 h-[1.5px] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} style={{ background: 'var(--color-ink)' }} />
                                <span className={`block w-4 h-[1.5px] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ background: 'var(--color-ink)' }} />
                                <span className={`block w-4 h-[1.5px] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} style={{ background: 'var(--color-ink)' }} />
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Mobile menu dropdown */}
            {menuOpen && (
                <div
                    ref={mobileMenuRef}
                    className="fixed top-0 left-0 right-0 z-40 pt-16 pb-8 px-5 md:hidden flex flex-col gap-3"
                    style={{
                        background: 'rgba(5,5,8,0.97)',
                        backdropFilter: 'blur(24px)',
                        borderBottom: '1px solid rgba(0,245,255,0.12)',
                    }}
                >
                    <div className="flex items-center justify-between py-2 border-b text-[9px] font-mono uppercase tracking-widest" style={{ borderColor: 'rgba(0,245,255,0.10)', color: 'var(--color-graphite)' }}>
                        <span>Navigation</span>
                        <span style={{ color: 'var(--color-accent)' }}>SILUNA.SYS</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                        {navLinks.map(({ label, id, num }) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                onClick={(e) => handleNavClick(e, id)}
                                className={`px-3 py-3 text-xs font-mono tracking-[0.16em] uppercase transition-colors flex items-center justify-between ${
                                    activeNav === id
                                        ? 'font-bold'
                                        : ''
                                }`}
                                style={{
                                    border: activeNav === id ? '1px solid var(--color-accent)' : '1px solid rgba(0,245,255,0.08)',
                                    background: activeNav === id ? 'rgba(0,245,255,0.08)' : 'rgba(0,245,255,0.03)',
                                    borderRadius: '8px',
                                    color: activeNav === id ? 'var(--color-accent)' : 'var(--color-graphite)',
                                }}
                            >
                                <span><span style={{ color: 'var(--color-accent)', marginRight: 6 }}>{num}.</span>{label}</span>
                                {activeNav === id && <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-accent)' }} />}
                            </a>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 pt-3" style={{ borderTop: '1px solid rgba(0,245,255,0.08)' }}>
                        <button
                            onClick={() => { setMenuOpen(false); setMeetingModalOpen(true); }}
                            className="flex-1 py-2.5 font-mono text-[10px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                            style={{
                                background: 'var(--color-accent)',
                                color: '#050508',
                                borderRadius: '8px',
                                boxShadow: '0 0 20px rgba(0,245,255,0.3)',
                            }}
                        >
                            <Calendar size={12} />
                            <span>Book a Call</span>
                        </button>
                        <a
                            href="https://github.com/GitGuru29"
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] uppercase"
                            style={{
                                border: '1px solid rgba(0,245,255,0.14)',
                                color: 'var(--color-graphite)',
                                borderRadius: '8px',
                            }}
                        >
                            GitHub ↗
                        </a>
                    </div>
                </div>
            )}
        </>
    );
}
