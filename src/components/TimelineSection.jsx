import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUpDown, Sparkles, Terminal, Activity, ChevronLeft, ChevronRight, Compass, Film, Disc } from 'lucide-react';
import usePageReveal from '../utils/usePageReveal';
import useStore from '../store/useStore';
import { playClickSound } from '../utils/soundFX';

const milestones = [
    {
        id: 'log-08',
        year: '2026',
        quarter: 'NOW',
        timecode: '00:03:45:12',
        title: 'Final Year Thesis & AeroLang LLVM Backend',
        type: 'ACTIVE R&D',
        domain: 'Distributed Systems & Compiler IR',
        projectId: 'aerolang',
        description: 'Completing final year research thesis on high-performance distributed systems while upgrading the AeroLang compiler backend to emit optimized LLVM IR for cross-platform native binaries.',
        tags: ['LLVM IR', 'C++20', 'Distributed Systems', 'SSA Passes'],
        highlight: true,
    },
    {
        id: 'log-07',
        year: '2026',
        quarter: 'Q2',
        timecode: '00:03:12:04',
        title: 'AegisLayer — On-Device ML System Daemon',
        type: 'SYSTEM DAEMON',
        domain: 'Android Internals & Embedded ML',
        projectId: 'aegislayer',
        description: 'Shipped an autonomous Android Kotlin daemon with a zero-dependency embedded machine learning pipeline for passive habit learning and automated system tuning under a <8MB RAM ceiling.',
        tags: ['Kotlin', 'Android Internals', 'Zero-Dep ML', 'Coroutines'],
        highlight: true,
    },
    {
        id: 'log-06',
        year: '2026',
        quarter: 'Q1',
        timecode: '00:02:50:18',
        title: 'Market Regime Intelligence Engine',
        type: 'QUANTITATIVE AI',
        domain: 'Multi-Factor Regime Classification',
        projectId: 'market-regime-intelligence',
        description: 'Designed an AI-driven quantitative market intelligence system classifying volatility regimes using multi-factor analysis, dynamic risk models, and distributed PySpark pipelines.',
        tags: ['Python', 'PySpark', 'Quantitative ML', 'Risk Engine'],
        highlight: true,
    },
    {
        id: 'log-05',
        year: '2025',
        quarter: 'Q3',
        timecode: '00:02:15:22',
        title: 'TitanShare — Kernel uinput & mDNS Suite',
        type: 'LINUX / ANDROID',
        domain: 'Hardware Input Emulation',
        projectId: 'titanshare',
        description: 'Engineered a cross-platform integration suite bridging Android and Linux with a C++ daemon utilizing kernel /dev/uinput hardware emulation, zero-config mDNS discovery, and systemd integration.',
        tags: ['C++', 'uinput', 'mDNS', 'systemd', 'Binary Protocol'],
    },
    {
        id: 'log-04',
        year: '2025',
        quarter: 'Q1',
        timecode: '00:01:42:08',
        title: 'AeroLang — Compiler Frontend & AST Architecture',
        type: 'COMPILER ENG',
        domain: 'Language Design & NDK Codegen',
        projectId: 'aerolang',
        description: 'Architected the deterministic lexer, recursive-descent parser, and AST verification pipeline for a custom compiled programming language targeting native Android binaries via the NDK.',
        tags: ['C++', 'LLVM', 'Compiler Design', 'Android NDK'],
        highlight: true,
    },
    {
        id: 'log-03',
        year: '2024',
        quarter: 'Q4',
        timecode: '00:01:10:30',
        title: 'AutoGpuSwitcher for Arch Linux',
        type: 'KERNEL / OS',
        domain: 'ELF Binary Analysis & Pacman Hooks',
        projectId: 'autogpuswitcher',
        description: 'Automated hybrid NVIDIA/AMD GPU switching via ELF symbol inspection and pacman transaction hooks — eliminating manual prime-run prefixes system-wide with zero background daemon overhead.',
        tags: ['Bash', 'ELF Internals', 'Arch Linux', 'pacman Hooks'],
    },
    {
        id: 'log-02',
        year: '2024',
        quarter: 'Q3',
        timecode: '00:00:44:16',
        title: 'NeonMonitor & Direct /proc CLI Tooling',
        type: 'LINUX TOOLING',
        domain: 'System Telemetry & Process Control',
        projectId: 'neonmonitor',
        description: 'Developed a real-time Linux process monitor in C++ reading directly from /proc/stat and VmRSS descriptors, featuring live CPU delta telemetry and signal dispatch.',
        tags: ['Linux', 'C++17', '/proc', 'ncurses TUI'],
    },
    {
        id: 'log-01',
        year: '2024',
        quarter: 'Q1',
        timecode: '00:00:22:05',
        title: 'Bybridge — Cross-Device Ecosystem Daemon',
        type: 'NETWORKING IPC',
        domain: 'POSIX Sockets & H.264 RTP Streaming',
        projectId: 'bybridge',
        description: 'Built a C++ daemon enabling real-time control of Arch Linux from Android over WebSocket and TCP with custom H.264 RTP screen streaming and hardware biometric authentication.',
        tags: ['WebSocket', 'C++', 'Android', 'H.264 RTP'],
        highlight: true,
    },
    {
        id: 'log-00',
        year: '2023',
        quarter: 'Q3',
        timecode: '00:00:00:00',
        title: 'BSc in Software Engineering — Systems Track',
        type: 'FOUNDATION',
        domain: 'Computer Science & Low-Level Systems',
        description: 'Commenced BSc in Software Engineering, immediately focusing on C/C++ memory models, Linux kernel internals, and native Android architecture.',
        tags: ['C/C++', 'Computer Architecture', 'Linux', 'Algorithms'],
    },
];

const ERAS = ['ALL', '2026', '2025', '2024', '2023'];

export default function TimelineSection() {
    const [viewMode, setViewMode] = useState('orbital'); // 'orbital' | 'chronicle'
    const [selectedEra, setSelectedEra] = useState('ALL');
    const [newestFirst, setNewestFirst] = useState(true);
    const [scrollPos, setScrollPos] = useState(0);

    const reelRef = useRef(null);
    const soundEnabled = useStore((s) => s.soundEnabled);
    const containerRef = usePageReveal({ selector: '.timeline-row, .orbital-card', y: 32, stagger: 0.08 });

    const filteredMilestones = useMemo(() => {
        let list = selectedEra === 'ALL' ? milestones : milestones.filter((m) => m.year === selectedEra);
        return newestFirst ? list : [...list].reverse();
    }, [selectedEra, newestFirst]);

    const handleEraSelect = (era) => {
        setSelectedEra(era);
        playClickSound(soundEnabled);
        if (reelRef.current) {
            reelRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const handleScrollLeft = () => {
        if (reelRef.current) {
            reelRef.current.scrollBy({ left: -360, behavior: 'smooth' });
            playClickSound(soundEnabled);
        }
    };

    const handleScrollRight = () => {
        if (reelRef.current) {
            reelRef.current.scrollBy({ left: 360, behavior: 'smooth' });
            playClickSound(soundEnabled);
        }
    };

    const handleReelScroll = () => {
        if (reelRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = reelRef.current;
            const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100 || 0;
            setScrollPos(progress);
        }
    };

    return (
        <section ref={containerRef} className="relative w-full overflow-hidden z-10">

            {/* ── Top Chronicle & Orbital Reel Toolbar ── */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-[rgba(0,245,255,0.12)]">
                {/* Left: Telemetry Indicator */}
                <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] uppercase text-graphite">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse shadow-[0_0_8px_var(--color-accent)]" />
                    <span>TIMELINE OS // {filteredMilestones.length} SLATES RECORDED (2023–2026)</span>
                </div>

                {/* Right: Mode & Era Controls */}
                <div className="flex flex-wrap items-center gap-2">
                    {/* Era Quick Jump Buttons */}
                    <div className="flex items-center gap-1 p-1 rounded-full bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)]">
                        {ERAS.map((era) => (
                            <button
                                key={era}
                                onClick={() => handleEraSelect(era)}
                                className={`px-2.5 py-1 rounded-full font-mono text-[8.5px] uppercase tracking-wider transition-all cursor-pointer ${
                                    selectedEra === era
                                        ? 'bg-[var(--color-accent)] text-black font-bold shadow-[0_0_10px_var(--color-accent)]'
                                        : 'text-graphite hover:text-[var(--color-ink)]'
                                }`}
                            >
                                {era}
                            </button>
                        ))}
                    </div>

                    {/* View Switcher: Orbital vs Chronicle */}
                    <div className="flex items-center gap-1 p-1 rounded-full bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)]">
                        <button
                            onClick={() => {
                                setViewMode('orbital');
                                playClickSound(soundEnabled);
                            }}
                            className={`px-3 py-1 rounded-full font-mono text-[8.5px] uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                                viewMode === 'orbital'
                                    ? 'bg-[var(--color-accent)]/20 border border-[var(--color-accent)] text-[var(--color-accent)] font-bold'
                                    : 'text-graphite hover:text-[var(--color-ink)]'
                            }`}
                        >
                            <Film size={11} />
                            <span>ORBITAL REEL</span>
                        </button>
                        <button
                            onClick={() => {
                                setViewMode('chronicle');
                                playClickSound(soundEnabled);
                            }}
                            className={`px-3 py-1 rounded-full font-mono text-[8.5px] uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                                viewMode === 'chronicle'
                                    ? 'bg-[var(--color-accent)]/20 border border-[var(--color-accent)] text-[var(--color-accent)] font-bold'
                                    : 'text-graphite hover:text-[var(--color-ink)]'
                            }`}
                        >
                            <ArrowUpDown size={11} />
                            <span>CHRONICLE</span>
                        </button>
                    </div>

                    {/* Order Flip */}
                    <button
                        type="button"
                        onClick={() => {
                            setNewestFirst((v) => !v);
                            playClickSound(soundEnabled);
                        }}
                        className="px-3 py-1.5 rounded-full border border-[rgba(0,245,255,0.16)] bg-[rgba(0,245,255,0.04)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-ink)] flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                        <ArrowUpDown size={11} className="text-[var(--color-accent)]" />
                        <span>{newestFirst ? 'NEWEST' : 'OLDEST'}</span>
                    </button>
                </div>
            </div>

            {/* ── VIEW 1: KUBRICK ORBITAL TIME REEL ── */}
            {viewMode === 'orbital' && (
                <div className="relative w-full flex flex-col gap-6">
                    {/* Scrub Progress & Arrows */}
                    <div className="flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-3">
                            <span className="text-[9px] uppercase tracking-widest text-graphite">REEL SCRUBBER:</span>
                            <div className="w-32 md:w-56 h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                                <div
                                    className="h-full bg-[var(--color-accent)] shadow-[0_0_8px_var(--color-accent)] transition-all duration-150"
                                    style={{ width: `${Math.max(5, scrollPos)}%` }}
                                />
                            </div>
                            <span className="text-[9px] text-[var(--color-accent)] font-bold tabular-nums">{scrollPos.toFixed(0)}%</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleScrollLeft}
                                aria-label="Scroll left"
                                className="w-8 h-8 rounded-full border border-[rgba(0,245,255,0.15)] bg-[rgba(10,11,15,0.6)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] flex items-center justify-center transition-all cursor-pointer text-graphite"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={handleScrollRight}
                                aria-label="Scroll right"
                                className="w-8 h-8 rounded-full border border-[rgba(0,245,255,0.15)] bg-[rgba(10,11,15,0.6)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] flex items-center justify-center transition-all cursor-pointer text-graphite"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Track */}
                    <div
                        ref={reelRef}
                        onScroll={handleReelScroll}
                        className="w-full flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory select-none"
                        style={{ scrollBehavior: 'smooth' }}
                    >
                        {filteredMilestones.map((m, i) => {
                            const idxLabel = String(newestFirst ? filteredMilestones.length - i : i + 1).padStart(2, '0');
                            const isActive = m.type === 'ACTIVE R&D';
                            return (
                                <div
                                    key={m.id}
                                    className={`orbital-card snap-start shrink-0 w-[300px] sm:w-[360px] md:w-[410px] p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-md flex flex-col justify-between group ${
                                        isActive
                                            ? 'border-[var(--color-accent)] bg-[rgba(10,11,15,0.92)] shadow-[0_0_30px_rgba(0,245,255,0.14)]'
                                            : 'border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.65)] hover:border-[rgba(0,245,255,0.35)] hover:bg-[rgba(10,11,15,0.85)]'
                                    }`}
                                >
                                    {/* Top accent beam */}
                                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div>
                                        {/* Slate & Timecode HUD Header */}
                                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[rgba(0,245,255,0.08)]">
                                            <div className="flex items-center gap-2">
                                                <span className="px-2.5 py-0.5 rounded-full font-mono text-[8px] tracking-[0.2em] uppercase font-bold bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)]">
                                                    {m.type}
                                                </span>
                                                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-graphite">
                                                    SLATE // {idxLabel}
                                                </span>
                                            </div>
                                            <span className="font-mono text-[9.5px] tracking-widest text-[var(--color-accent)] font-bold">
                                                {m.timecode || '00:00:00:00'}
                                            </span>
                                        </div>

                                        {/* Year & Quarter Giant Badge */}
                                        <div className="flex items-baseline gap-2 mb-2">
                                            <span className="font-extrabold text-3xl font-mono text-[var(--color-ink)]" style={{ fontFamily: "'Syne', sans-serif" }}>
                                                {m.year}
                                            </span>
                                            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold">
                                                · {m.quarter}
                                            </span>
                                        </div>

                                        <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-graphite mb-3">
                                            {m.domain}
                                        </div>

                                        {/* Title */}
                                        <h3
                                            className="font-bold text-lg md:text-xl text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors leading-snug mb-3"
                                            style={{ fontFamily: "'Syne', sans-serif" }}
                                        >
                                            {m.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-xs text-graphite leading-relaxed mb-4 font-sans line-clamp-3">
                                            {m.description}
                                        </p>
                                    </div>

                                    {/* Footer: Tags + Dossier Link */}
                                    <div className="pt-3 border-t border-[rgba(0,245,255,0.08)] flex items-center justify-between gap-3">
                                        <div className="flex flex-wrap gap-1">
                                            {m.tags.slice(0, 3).map((tag, ti) => (
                                                <span
                                                    key={ti}
                                                    className="font-mono text-[8px] uppercase tracking-wider px-2 py-0.5 rounded bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.08)] text-graphite"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {m.projectId && (
                                            <Link
                                                to={`/project/${m.projectId}`}
                                                className="inline-flex items-center gap-1 font-mono text-[9px] tracking-widest uppercase text-[var(--color-accent)] font-bold hover:underline shrink-0"
                                            >
                                                <span>DOSSIER</span>
                                                <ArrowUpRight size={11} />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ── VIEW 2: VERTICAL CHRONICLE ── */}
            {viewMode === 'chronicle' && (
                <div className="relative flex flex-col items-center">
                    {/* Vertical glowing spine (Desktop) */}
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full hidden md:block"
                        style={{
                            background: 'linear-gradient(180deg, var(--color-accent) 0%, rgba(0,245,255,0.2) 60%, transparent 100%)',
                            boxShadow: '0 0 12px rgba(0,245,255,0.3)',
                        }}
                    />

                    {/* Mobile spine */}
                    <div
                        className="absolute top-0 left-4 w-[2px] h-full md:hidden"
                        style={{
                            background: 'linear-gradient(180deg, var(--color-accent) 0%, rgba(0,245,255,0.2) 60%, transparent 100%)',
                        }}
                    />

                    {filteredMilestones.map((m, i) => {
                        const isLeft = i % 2 === 0;
                        const idxLabel = String(newestFirst ? filteredMilestones.length - i : i + 1).padStart(2, '0');

                        return (
                            <div
                                key={m.id}
                                className="timeline-row relative w-full grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0 mb-10 md:mb-12 will-change-all"
                            >
                                {/* Left side */}
                                <div className={`hidden md:flex ${isLeft ? 'md:pr-12 flex-col items-end' : 'md:pr-12 flex-col items-end justify-start pt-4 text-right'}`}>
                                    {isLeft ? (
                                        <TimelineCard milestone={m} idxLabel={idxLabel} />
                                    ) : (
                                        <TimelineOppositeMeta milestone={m} idxLabel={idxLabel} align="right" />
                                    )}
                                </div>

                                {/* Center glowing node */}
                                <div className="hidden md:flex flex-col items-center justify-start pt-6 w-10">
                                    <div
                                        className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                                            m.highlight
                                                ? 'bg-[var(--color-accent)] border-[#050508] shadow-[0_0_16px_var(--color-accent)] scale-110'
                                                : 'bg-[#0a0b0f] border-[var(--color-accent)] opacity-80'
                                        } shrink-0 relative z-10`}
                                    />
                                </div>

                                {/* Right side */}
                                <div className={`hidden md:flex ${!isLeft ? 'md:pl-12 flex-col items-start' : 'md:pl-12 flex-col items-start justify-start pt-4 text-left'}`}>
                                    {!isLeft ? (
                                        <TimelineCard milestone={m} idxLabel={idxLabel} />
                                    ) : (
                                        <TimelineOppositeMeta milestone={m} idxLabel={idxLabel} align="left" />
                                    )}
                                </div>

                                {/* Mobile layout */}
                                <div className="pl-10 flex flex-col items-start md:hidden relative">
                                    <div
                                        className={`absolute left-[11px] top-6 w-3 h-3 rounded-full border z-10 ${
                                            m.highlight ? 'bg-[var(--color-accent)] border-white shadow-[0_0_10px_var(--color-accent)]' : 'bg-[#0a0b0f] border-[var(--color-accent)]'
                                        }`}
                                    />
                                    <TimelineCard milestone={m} idxLabel={idxLabel} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

function TimelineOppositeMeta({ milestone, idxLabel, align }) {
    const isActive = milestone.type === 'ACTIVE R&D';
    return (
        <div className={`flex flex-col gap-1 select-none ${align === 'right' ? 'items-end text-right' : 'items-start text-left'}`}>
            <span className="font-mono text-[9px] tracking-[0.26em] uppercase font-bold text-[var(--color-accent)]">
                CHRONICLE // {idxLabel}
            </span>
            <div
                className="font-extrabold text-3xl lg:text-4xl leading-none tracking-tight tabular-nums text-[var(--color-ink)]"
                style={{ fontFamily: "'Syne', sans-serif" }}
            >
                {milestone.year} <span className="text-[var(--color-accent)] text-xl font-mono">· {milestone.quarter}</span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-graphite">
                {milestone.domain}
            </span>
            {isActive && (
                <span className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[8.5px] tracking-[0.2em] uppercase text-emerald-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE WORKBENCH
                </span>
            )}
        </div>
    );
}

function TimelineCard({ milestone, idxLabel }) {
    const isActive = milestone.type === 'ACTIVE R&D';

    return (
        <div
            className={`w-full group p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                isActive
                    ? 'border-[rgba(0,245,255,0.35)] bg-[rgba(0,245,255,0.04)] shadow-[0_0_24px_rgba(0,245,255,0.08)]'
                    : 'border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] hover:border-[rgba(0,245,255,0.30)] hover:bg-[rgba(10,11,15,0.85)]'
            }`}
        >
            {/* Top Accent glow line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Header row */}
            <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[rgba(0,245,255,0.08)] gap-3">
                <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full font-mono text-[8.5px] tracking-[0.2em] uppercase font-bold bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)]">
                        {milestone.type}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-graphite hidden sm:inline">
                        #{idxLabel}
                    </span>
                </div>
                <span className={`text-[10px] font-mono tracking-[0.2em] font-bold ${isActive ? 'text-[var(--color-accent)]' : 'text-graphite'}`}>
                    {milestone.year} · {milestone.quarter}
                </span>
            </div>

            {/* Title */}
            <h3
                className="text-lg md:text-xl font-bold text-[var(--color-ink)] mb-2.5 leading-snug group-hover:text-[var(--color-accent)] transition-colors"
                style={{ fontFamily: "'Syne', sans-serif" }}
            >
                {milestone.title}
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-graphite leading-relaxed mb-4 font-sans">
                {milestone.description}
            </p>

            {/* Footer: Tags + Link */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[rgba(0,245,255,0.08)]">
                <div className="flex flex-wrap gap-1.5">
                    {milestone.tags.map((tag, ti) => (
                        <span
                            key={ti}
                            className="text-[8.5px] font-mono tracking-[0.14em] uppercase text-graphite border border-[rgba(0,245,255,0.08)] bg-[rgba(0,245,255,0.03)] rounded px-2 py-0.5"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {milestone.projectId && (
                    <Link
                        to={`/project/${milestone.projectId}`}
                        data-cursor="Open Dossier"
                        className="inline-flex items-center gap-1 font-mono text-[9.5px] tracking-[0.2em] uppercase text-[var(--color-accent)] font-bold hover:underline no-underline ml-auto"
                    >
                        <span>Dossier</span>
                        <ArrowUpRight size={12} />
                    </Link>
                )}
            </div>
        </div>
    );
}
