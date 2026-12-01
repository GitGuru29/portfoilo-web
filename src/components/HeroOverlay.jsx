import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Copy, Check, Calendar, Cpu, Terminal, Layers, Zap, Crosshair, Radio, ChevronDown } from 'lucide-react';
import useStore, { MOODS } from '../store/useStore';
import { anchorToSection } from '../utils/scrollToSection';
import { playClickSound } from '../utils/soundFX';

gsap.registerPlugin(ScrollTrigger);

const PLATES = [
    { id: 'p1', label: 'PLATE I · ARCHITECT', src: '/assets/profile.png', pos: '50% 28%' },
    { id: 'p2', label: 'PLATE II · WORKBENCH', src: '/assets/headset-profile-2.jpg', pos: '50% 35%' },
];

export default function HeroOverlay() {
    const heroPinRef      = useRef(null);
    const sceneRef        = useRef(null);
    const apertureRef     = useRef(null);
    const titleTopRef     = useRef(null);
    const titleBottomRef  = useRef(null);
    const reticleRef      = useRef(null);
    const hudTopRef       = useRef(null);
    const hudBottomRef    = useRef(null);
    const scrollPromptRef = useRef(null);
    const svgCircleRef    = useRef(null);
    const statsRowRef     = useRef(null);

    const setMood             = useStore((s) => s.setMood);
    const setMeetingModalOpen = useStore((s) => s.setMeetingModalOpen);
    const soundEnabled        = useStore((s) => s.soundEnabled);

    const [activePlate, setActivePlate]   = useState(0);
    const [copiedEmail, setCopiedEmail]   = useState(false);
    const [timecode, setTimecode]         = useState('00:00:26:12');

    // Live film reel timecode simulation
    useEffect(() => {
        let frame = 12;
        let sec = 26;
        let min = 0;
        const interval = setInterval(() => {
            frame = (frame + 1) % 60;
            if (frame === 0) {
                sec = (sec + 1) % 60;
                if (sec === 0) min = (min + 1) % 60;
            }
            setTimecode(`00:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(frame).padStart(2, '0')}`);
        }, 1000 / 30);
        return () => clearInterval(interval);
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('sdangalla44@gmail.com');
        setCopiedEmail(true);
        playClickSound(soundEnabled);
        setTimeout(() => setCopiedEmail(false), 2200);
    };

    // ── KUBRICK PINNED SCROLL ZOOM & APERTURE EXPANSION ──
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial dramatic entrance timeline
            const enterTl = gsap.timeline({ delay: 0.15 });

            enterTl.fromTo(
                hudTopRef.current,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
            );

            enterTl.fromTo(
                [titleTopRef.current, titleBottomRef.current],
                { yPercent: 110, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.15, ease: 'power4.out' },
                '-=0.5'
            );

            enterTl.fromTo(
                apertureRef.current,
                { scale: 0.88, opacity: 0, clipPath: 'inset(18% 18% 18% 18%)' },
                { scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.out' },
                '-=0.8'
            );

            enterTl.fromTo(
                [hudBottomRef.current, scrollPromptRef.current, statsRowRef.current],
                { opacity: 0, y: 15 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
                '-=0.6'
            );

            // ── The Pinned Scroll Scrub: Aperture Zoom & Text Split ──
            const scrubTl = gsap.timeline({
                scrollTrigger: {
                    trigger: heroPinRef.current,
                    start: 'top top',
                    end: '+=130%',
                    pin: true,
                    scrub: 1,
                    onUpdate: (self) => {
                        // Morph SVG path stroke-dashoffset on scroll
                        if (svgCircleRef.current) {
                            const offset = 1000 * (1 - self.progress);
                            svgCircleRef.current.style.strokeDashoffset = `${offset}`;
                        }
                    },
                },
            });

            // 1. Text splits away vertically (Top rises, bottom sinks)
            scrubTl.to(titleTopRef.current, { yPercent: -140, opacity: 0, ease: 'power1.inOut' }, 0);
            scrubTl.to(titleBottomRef.current, { yPercent: 140, opacity: 0, ease: 'power1.inOut' }, 0);

            // 2. Central aperture frame zooms into the screen (Kubrick 2001 Stargate zoom)
            scrubTl.to(apertureRef.current, {
                scale: 1.9,
                boxShadow: '0 0 100px rgba(0,245,255,0.4)',
                ease: 'power1.inOut',
            }, 0);

            // 3. Compass reticle spins 180 degrees
            scrubTl.to(reticleRef.current, { rotation: 180, scale: 1.3, opacity: 0.2, ease: 'none' }, 0);

            // 4. HUD elements fade out as camera descends
            scrubTl.to([hudTopRef.current, hudBottomRef.current, scrollPromptRef.current, statsRowRef.current], {
                opacity: 0,
                y: 30,
                ease: 'power2.in',
            }, 0.2);

            setMood(MOODS.HERO);
        }, heroPinRef);

        return () => ctx.revert();
    }, [setMood]);

    const currentPlate = PLATES[activePlate];

    return (
        <div ref={heroPinRef} className="w-full h-screen relative bg-[var(--color-void)] overflow-hidden select-none">
            <div ref={sceneRef} className="w-full h-full relative flex flex-col justify-between p-4 sm:p-6 md:p-8">

                {/* ── BACKGROUND KUBRICK COMPASS & SVG RETICLE ── */}
                <div
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
                >
                    {/* Rotating SVG Reticle */}
                    <div ref={reticleRef} className="w-[500px] sm:w-[650px] md:w-[850px] h-[500px] sm:h-[650px] md:h-[850px] relative opacity-15">
                        <svg viewBox="0 0 400 400" className="w-full h-full text-[var(--color-accent)]">
                            <circle
                                ref={svgCircleRef}
                                cx="200"
                                cy="200"
                                r="180"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.8"
                                strokeDasharray="6 4"
                                className="svg-draw-path"
                            />
                            <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
                            <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.5" />
                            <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.5" />
                            {/* Degree tick markers */}
                            <text x="200" y="35" textAnchor="middle" fill="currentColor" fontSize="7" fontFamily="monospace">000°</text>
                            <text x="365" y="203" textAnchor="middle" fill="currentColor" fontSize="7" fontFamily="monospace">090°</text>
                            <text x="200" y="375" textAnchor="middle" fill="currentColor" fontSize="7" fontFamily="monospace">180°</text>
                            <text x="35" y="203" textAnchor="middle" fill="currentColor" fontSize="7" fontFamily="monospace">270°</text>
                        </svg>
                    </div>
                </div>

                {/* Ambient vignette */}
                <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(2,2,4,0.7) 100%)',
                    }}
                />

                {/* ── TOP HUD STRIP (Kubrick Camera Telemetry) ── */}
                <header ref={hudTopRef} className="relative z-20 flex items-center justify-between text-graphite font-mono text-[9px] sm:text-[10px] tracking-[0.25em] uppercase border-b border-[rgba(255,255,255,0.08)] pb-3">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-rose-500 font-bold">
                            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                            REC [●]
                        </span>
                        <span className="hidden sm:inline opacity-40">|</span>
                        <span className="text-[var(--color-accent)] font-semibold">{timecode}</span>
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-graphite/70">
                        <span>FPS: 60.0</span>
                        <span>·</span>
                        <span>APERTURE: ƒ/1.4</span>
                        <span>·</span>
                        <span>FORMAT: 65MM RAW</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-[var(--color-accent)] font-semibold">COLOMBO // 6°55′N 79°51′E</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                </header>

                {/* ── CENTER SCENE: MONUMENTAL SPLIT HEADLINE & APERTURE FRAME ── */}
                <main className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto">

                    {/* TOP HALF HEADLINE */}
                    <div className="w-full text-center overflow-hidden z-20 pointer-events-none">
                        <div ref={titleTopRef} className="will-change-transform">
                            <div className="font-mono text-[9px] sm:text-[11px] tracking-[0.35em] text-[var(--color-accent)] uppercase font-semibold mb-2">
                                — PERSONAL OPERATING SYSTEM &amp; SYSTEMS ARCHITECT —
                            </div>
                            <h1
                                className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-[var(--color-ink)]"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                SILUNA
                            </h1>
                        </div>
                    </div>

                    {/* CENTRAL APERTURE / MONOLITH VIEWPORT */}
                    <div
                        ref={apertureRef}
                        className="cinematic-viewfinder relative w-[220px] sm:w-[280px] md:w-[340px] h-[250px] sm:h-[300px] md:h-[360px] my-2 sm:my-3 rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.20)] shadow-[0_0_60px_rgba(0,0,0,0.8)] z-10 will-change-transform group cursor-pointer"
                        style={{
                            background: '#07080c',
                        }}
                    >
                        {/* Film Specimen Image */}
                        <img
                            key={currentPlate.src}
                            src={currentPlate.src}
                            alt="Siluna Nusal Dangalla"
                            fetchPriority="high"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            style={{ objectPosition: currentPlate.pos }}
                        />

                        {/* Scanline overlay */}
                        <div
                            aria-hidden
                            className="absolute inset-0 pointer-events-none opacity-20"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)',
                            }}
                        />

                        {/* Top-left plate badge */}
                        <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[rgba(0,0,0,0.7)] border border-[rgba(255,255,255,0.15)] font-mono text-[8px] tracking-[0.2em] uppercase text-[var(--color-accent)] backdrop-blur-md">
                            {currentPlate.label}
                        </div>

                        {/* Plate switcher */}
                        <div className="absolute top-3 right-3 flex items-center gap-1 z-30">
                            {PLATES.map((p, idx) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActivePlate(idx);
                                        playClickSound(soundEnabled);
                                    }}
                                    className={`px-2 py-0.5 rounded font-mono text-[8px] uppercase tracking-wider cursor-pointer transition-all ${
                                        activePlate === idx
                                            ? 'bg-[var(--color-accent)] text-[#050508] font-bold shadow-[0_0_8px_var(--color-accent)]'
                                            : 'bg-black/60 text-graphite hover:text-white border border-white/10'
                                    }`}
                                >
                                    0{idx + 1}
                                </button>
                            ))}
                        </div>

                        {/* Bottom stack overlay */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono tracking-widest uppercase text-white/80">
                            <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10">C++20 · KOTLIN · LLVM</span>
                            <span className="text-[var(--color-accent)] font-bold">1:1 SCALE</span>
                        </div>
                    </div>

                    {/* BOTTOM HALF HEADLINE */}
                    <div className="w-full text-center overflow-hidden z-20 pointer-events-none">
                        <div ref={titleBottomRef} className="will-change-transform">
                            <h2
                                className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-[var(--color-accent)]"
                                style={{
                                    fontFamily: "'Syne', sans-serif",
                                    textShadow: '0 0 50px rgba(223,177,91,0.25)',
                                }}
                            >
                                NUSAL
                            </h2>
                            <div className="font-mono text-[9px] sm:text-[11px] tracking-[0.28em] text-graphite uppercase font-medium mt-2">
                                DAEMONS · LLVM IR · KERNEL SUBSYSTEMS · ZERO-LATENCY IPC
                            </div>
                        </div>
                    </div>

                </main>

                {/* ── BOTTOM HUD & METRICS STRIP ── */}
                <footer ref={hudBottomRef} className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.08)] pt-3 text-xs">
                    {/* Live stats */}
                    <div ref={statsRowRef} className="flex items-center gap-6 font-mono text-xs">
                        <div className="flex flex-col">
                            <span className="font-extrabold text-[var(--color-ink)] text-base leading-none">12+</span>
                            <span className="text-[8px] tracking-[0.2em] text-graphite uppercase mt-0.5">Systems Shipped</span>
                        </div>
                        <div className="w-px h-6 bg-[rgba(255,255,255,0.1)]" />
                        <div className="flex flex-col">
                            <span className="font-extrabold text-[var(--color-accent)] text-base leading-none">&lt; 1ms</span>
                            <span className="text-[8px] tracking-[0.2em] text-graphite uppercase mt-0.5">IPC Latency</span>
                        </div>
                        <div className="w-px h-6 bg-[rgba(255,255,255,0.1)]" />
                        <div className="flex flex-col">
                            <span className="font-extrabold text-[var(--color-ink)] text-base leading-none">495+</span>
                            <span className="text-[8px] tracking-[0.2em] text-graphite uppercase mt-0.5">Commits / Year</span>
                        </div>
                    </div>

                    {/* Action CTAs */}
                    <div className="flex items-center gap-3">
                        <a
                            href="#projects"
                            onClick={anchorToSection('projects')}
                            className="px-5 py-2.5 rounded-full bg-[var(--color-accent)] text-[#050508] font-mono text-[10px] tracking-[0.2em] uppercase font-bold transition-all shadow-[0_0_20px_rgba(223,177,91,0.3)] hover:scale-105 no-underline"
                        >
                            Explore Filmography ↗
                        </a>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.15)] bg-white/5 hover:border-[var(--color-accent)] text-graphite hover:text-[var(--color-ink)] font-mono text-[10px] tracking-[0.2em] uppercase transition-all cursor-pointer"
                        >
                            {copiedEmail ? 'Wire Copied ✓' : 'Direct Wire'}
                        </button>
                    </div>

                    {/* Scroll Indicator Prompt */}
                    <div ref={scrollPromptRef} className="hidden lg:flex items-center gap-2 text-graphite font-mono text-[9px] tracking-[0.25em] uppercase">
                        <span>Scroll To Descend</span>
                        <ChevronDown size={12} className="animate-bounce text-[var(--color-accent)]" />
                    </div>
                </footer>

            </div>
        </div>
    );
}
