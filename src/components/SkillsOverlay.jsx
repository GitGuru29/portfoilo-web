import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Smartphone, Cpu, Activity, Shield, Layers, Code, Zap, Radio, RefreshCw } from 'lucide-react';
import usePageReveal from '../utils/usePageReveal';
import useStore from '../store/useStore';
import { playClickSound } from '../utils/soundFX';

const ARCHITECTURAL_PILLARS = [
    {
        num: '01',
        id: 'linux',
        title: 'Linux & Kernel Internals',
        subtitle: 'C/C++20 · POSIX · Daemons',
        icon: Terminal,
        summary: 'Low-overhead background daemons, hardware input emulation (/dev/uinput), direct /proc telemetry, and ELF binary inspection.',
        specs: ['POSIX Sockets & Threads', 'Linux uinput / evdev', 'systemd & IPC', 'ELF Symbol Analysis'],
        telemetry: { clock: '4.8 GHz', latency: '< 0.4ms', arch: 'x86_64 / ARM64', status: 'LOCKED' },
    },
    {
        num: '02',
        id: 'android',
        title: 'Android & NDK Architecture',
        subtitle: 'Kotlin · JNI/NDK · AOSP',
        icon: Smartphone,
        summary: 'System-level Android services, native C++ bridges via JNI, zero-config LAN discovery (NSD/mDNS), and hardware overlays.',
        specs: ['Kotlin Coroutines', 'Android NDK / C++', 'System Overlays', 'Hardware Biometrics'],
        telemetry: { clock: '3.2 GHz', latency: '< 1.2ms', arch: 'ARM64-v8a', status: 'ACTIVE' },
    },
    {
        num: '03',
        id: 'llvm',
        title: 'Compilers & Toolchains',
        subtitle: 'LLVM IR · AST · Codegen',
        icon: Cpu,
        summary: 'End-to-end language implementation from hand-written lexers and recursive-descent parsers to SSA form and LLVM IR emission.',
        specs: ['LLVM IR Backend', 'AST Verification', 'CMake / Clang / GCC', 'Cross-Compilation'],
        telemetry: { clock: 'PIPELINE', latency: '0.0ms (AOT)', arch: 'LLVM-18 SSA', status: 'VERIFIED' },
    },
    {
        num: '04',
        id: 'ml',
        title: 'Embedded ML & Quant Systems',
        subtitle: '0-Dep ML · Python · PySpark',
        icon: Activity,
        summary: 'Deterministic on-device habit inference pipelines in pure Kotlin alongside multi-factor quantitative market regime classifiers.',
        specs: ['Zero-Dep On-Device ML', 'PySpark Pipelines', 'Regime Classification', 'Risk-Adaptive Models'],
        telemetry: { clock: 'EVENT-BUS', latency: '< 2.5ms', arch: 'TENSOR-CORE', status: 'STABLE' },
    },
];

// SVG Morphing Shapes (paths for central Kubrick Aperture)
const MORPH_SHAPES = {
    linux: {
        label: 'IRIS APERTURE // LINUX KERNEL',
        path: 'M 100 20 C 144 20 180 56 180 100 C 180 144 144 180 100 180 C 56 180 20 144 20 100 C 20 56 56 20 100 20 Z',
        inner: 'M 100 50 A 50 50 0 1 0 100 150 A 50 50 0 1 0 100 50',
        spokes: [[100, 20, 100, 50], [180, 100, 150, 100], [100, 180, 100, 150], [20, 100, 50, 100]],
    },
    android: {
        label: 'HEXAGONAL BUS // ANDROID NDK',
        path: 'M 100 18 L 170 58 L 170 142 L 100 182 L 30 142 L 30 58 Z',
        inner: 'M 100 48 L 145 74 L 145 126 L 100 152 L 55 126 L 55 74 Z',
        spokes: [[100, 18, 100, 48], [170, 58, 145, 74], [170, 142, 145, 126], [100, 182, 100, 152]],
    },
    llvm: {
        label: 'DIAMOND SSA GRAPH // LLVM IR',
        path: 'M 100 12 L 188 100 L 100 188 L 12 100 Z',
        inner: 'M 100 48 L 152 100 L 100 152 L 48 100 Z',
        spokes: [[100, 12, 100, 48], [188, 100, 152, 100], [100, 188, 100, 152], [12, 100, 48, 100]],
    },
    ml: {
        label: 'RADAR STAR // QUANT INTELLIGENCE',
        path: 'M 100 15 L 124 76 L 185 100 L 124 124 L 100 185 L 76 124 L 15 100 L 76 76 Z',
        inner: 'M 100 60 L 115 85 L 140 100 L 115 115 L 100 140 L 85 115 L 60 100 L 85 85 Z',
        spokes: [[100, 15, 100, 60], [185, 100, 140, 100], [100, 185, 100, 140], [15, 100, 60, 100]],
    },
};

const MARKET_ROWS = [
    { item: 'C / C++ (17/20)', domain: 'Daemons · Compilers · NDK', index: 95, delta: 'PRIMARY' },
    { item: 'Kotlin / Java', domain: 'Android System Services · UI', index: 92, delta: 'PRIMARY' },
    { item: 'Linux Internals', domain: '/proc · uinput · ELF · systemd', index: 92, delta: 'ADVANCED' },
    { item: 'LLVM & Compiler IR', domain: 'Lexer · Parser · AST · SSA', index: 86, delta: 'CORE R&D' },
    { item: 'Android NDK / JNI', domain: 'Native Bridges · Binary IPC', index: 88, delta: 'SPECIALIST' },
    { item: 'Bash / Shell / POSIX', domain: 'Pacman Hooks · Build Automation', index: 87, delta: 'PRODUCTION' },
    { item: 'Python & PySpark', domain: 'Quantitative ML · Data Pipelines', index: 84, delta: 'ANALYTICS' },
    { item: 'React & Modern Web', domain: 'Interactive Systems · Three.js', index: 82, delta: 'FULLSTACK' },
];

const COMMODITY_ROWS = [
    { item: 'IPC Dispatch Latency', rate: '< 1.0 ms' },
    { item: 'Daemon Memory Ceiling', rate: '< 8.0 MB' },
    { item: 'Production Systems Shipped', rate: '12+ Builds' },
    { item: 'Engineering Practice', rate: '3+ Years' },
];

const CLASSIFIEDS = [
    'LLVM IR · SSA pass design & native codegen',
    'Kernel uinput · hardware input device emulation',
    'H.264 RTP · real-time low-latency video streaming',
    'ELF64 · binary header & symbol table inspection',
    'mDNS / NSD · zero-configuration LAN discovery',
    'Custom Binary Protocols · zero-copy socket framing',
    'CMake / Make / Ninja · deterministic build graphs',
    'Linux Namespaces & cgroups v2 · workload isolation',
];

export default function SkillsOverlay() {
    const containerRef = usePageReveal({ selector: '.pillar-card, .matrix-card', y: 28, stagger: 0.08 });
    const [activeDomain, setActiveDomain] = useState('linux');
    const [pulsePos, setPulsePos] = useState(0);
    const soundEnabled = useStore((s) => s.soundEnabled);

    // Continuous bus signal pulse animation
    useEffect(() => {
        let frame;
        const animate = () => {
            setPulsePos((p) => (p + 0.4) % 100);
            frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, []);

    const activePillar = ARCHITECTURAL_PILLARS.find((p) => p.id === activeDomain) || ARCHITECTURAL_PILLARS[0];
    const morphData = MORPH_SHAPES[activeDomain] || MORPH_SHAPES.linux;

    const handleSelectDomain = (id) => {
        setActiveDomain(id);
        playClickSound(soundEnabled);
    };

    return (
        <section ref={containerRef} className="w-full flex flex-col gap-8 bg-transparent relative z-10">

            {/* ── TOP: 4 ARCHITECTURAL DOMAIN PLATES ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ARCHITECTURAL_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    const isSelected = activeDomain === pillar.id;
                    return (
                        <div
                            key={pillar.num}
                            onClick={() => handleSelectDomain(pillar.id)}
                            className={`pillar-card group p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between relative overflow-hidden backdrop-blur-md shadow-lg cursor-pointer ${
                                isSelected
                                    ? 'border-[var(--color-accent)] bg-[rgba(10,11,15,0.92)] shadow-[0_0_24px_rgba(0,245,255,0.18)]'
                                    : 'border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] hover:border-[rgba(0,245,255,0.35)] hover:bg-[rgba(10,11,15,0.85)]'
                            }`}
                        >
                            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent transition-transform duration-500 origin-center ${
                                isSelected ? 'scale-x-100 opacity-100' : 'scale-x-0 group-hover:scale-x-100'
                            }`} />

                            <div>
                                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[rgba(0,245,255,0.08)]">
                                    <span className="font-mono text-[9px] tracking-[0.24em] uppercase text-[var(--color-accent)] font-bold">
                                        DOMAIN // {pillar.num}
                                    </span>
                                    <Icon size={16} className={`transition-colors ${isSelected ? 'text-[var(--color-accent)] scale-110' : 'text-graphite group-hover:text-[var(--color-accent)]'}`} />
                                </div>

                                <h3
                                    className="font-bold text-lg text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors leading-snug"
                                    style={{ fontFamily: "'Syne', sans-serif" }}
                                >
                                    {pillar.title}
                                </h3>
                                <div className="font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--color-accent)]/80 mt-1 mb-3 font-semibold">
                                    {pillar.subtitle}
                                </div>

                                <p className="text-xs text-graphite leading-relaxed mb-4 font-sans">
                                    {pillar.summary}
                                </p>
                            </div>

                            <div className="pt-3 border-t border-[rgba(0,245,255,0.08)] flex flex-wrap gap-1.5">
                                {pillar.specs.map((s) => (
                                    <span
                                        key={s}
                                        className="font-mono text-[8px] tracking-[0.12em] uppercase px-2 py-0.5 rounded bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.10)] text-graphite group-hover:text-[var(--color-ink)] transition-colors"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── KUBRICK SVG NEURAL BUS & MORPHING APERTURE CORE ── */}
            <div className="w-full matrix-card p-6 md:p-8 rounded-2xl border border-[rgba(0,245,255,0.12)] bg-[rgba(8,10,14,0.75)] backdrop-blur-md relative overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 mb-6 border-b border-[rgba(0,245,255,0.10)]">
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse shadow-[0_0_12px_var(--color-accent)]" />
                        <div>
                            <span className="font-mono text-[9.5px] tracking-[0.26em] uppercase text-graphite">
                                HARDWARE INTERCONNECT BUS // PATTERN 08: SVG PATH TRACING &amp; MORPHING
                            </span>
                            <h4 className="text-lg md:text-xl font-bold text-[var(--color-ink)] uppercase tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                                {morphData.label}
                            </h4>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-widest">
                        {ARCHITECTURAL_PILLARS.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => handleSelectDomain(p.id)}
                                className={`px-3 py-1 rounded-full border transition-all cursor-pointer ${
                                    activeDomain === p.id
                                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/15 text-[var(--color-accent)] font-bold shadow-[0_0_10px_var(--color-accent)]'
                                        : 'border-[rgba(0,245,255,0.12)] text-graphite hover:text-[var(--color-ink)] hover:border-[rgba(0,245,255,0.3)]'
                                }`}
                            >
                                {p.num} {p.id.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* SVG Morphing Aperture Visualizer (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col items-center justify-center relative p-4">
                        <div className="relative w-56 h-56 flex items-center justify-center">
                            {/* Ambient Glow Aura */}
                            <div
                                className="absolute inset-0 rounded-full opacity-30 blur-2xl transition-all duration-700"
                                style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
                            />

                            {/* Concentric rotating SVG guide circles */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none animate-[spin_40s_linear_infinite]" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(0,245,255,0.08)" strokeWidth="1" strokeDasharray="3 4" />
                                <circle cx="100" cy="100" r="76" fill="none" stroke="rgba(0,245,255,0.12)" strokeWidth="1" />
                            </svg>

                            {/* The Morphing Shape */}
                            <svg className="w-48 h-48 relative z-10 transition-transform duration-500 hover:scale-105" viewBox="0 0 200 200">
                                <defs>
                                    <linearGradient id="apertureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="rgba(0, 245, 255, 0.2)" stopOpacity="0.2" />
                                    </linearGradient>
                                    <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="var(--color-accent)" />
                                        <stop offset="100%" stopColor="#ffffff" />
                                    </linearGradient>
                                </defs>

                                {/* Morph Outer Path */}
                                <path
                                    d={morphData.path}
                                    fill="url(#apertureGrad)"
                                    stroke="url(#strokeGrad)"
                                    strokeWidth="2.5"
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    className="transition-all duration-700 ease-out drop-shadow-[0_0_12px_var(--color-accent)]"
                                />

                                {/* Morph Inner Path */}
                                <path
                                    d={morphData.inner}
                                    fill="rgba(5, 5, 8, 0.85)"
                                    stroke="var(--color-accent)"
                                    strokeWidth="1.5"
                                    strokeDasharray="4 2"
                                    className="transition-all duration-700 ease-out"
                                />

                                {/* Spokes / Crosshairs */}
                                {morphData.spokes.map(([x1, y1, x2, y2], i) => (
                                    <line
                                        key={i}
                                        x1={x1}
                                        y1={y1}
                                        x2={x2}
                                        y2={y2}
                                        stroke="var(--color-accent)"
                                        strokeWidth="1.5"
                                        className="transition-all duration-500"
                                    />
                                ))}

                                {/* Center Core Ping */}
                                <circle cx="100" cy="100" r="5" fill="var(--color-accent)" className="animate-ping origin-center" />
                                <circle cx="100" cy="100" r="3.5" fill="#ffffff" />
                            </svg>
                        </div>

                        <span className="font-mono text-[9px] tracking-[0.22em] text-graphite uppercase mt-4">
                            KUBRICK APERTURE // INTERACTIVE MORPH STATE
                        </span>
                    </div>

                    {/* Architectural Bus Telemetry & Diagnostics (7 cols) */}
                    <div className="lg:col-span-7 flex flex-col gap-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="p-3.5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.10)]">
                                <span className="font-mono text-[8.5px] uppercase tracking-widest text-graphite block mb-1">BUS CLOCK</span>
                                <span className="font-mono text-sm font-bold text-[var(--color-ink)] tabular-nums">{activePillar.telemetry.clock}</span>
                            </div>
                            <div className="p-3.5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.10)]">
                                <span className="font-mono text-[8.5px] uppercase tracking-widest text-graphite block mb-1">LATENCY SLA</span>
                                <span className="font-mono text-sm font-bold text-[var(--color-accent)] tabular-nums">{activePillar.telemetry.latency}</span>
                            </div>
                            <div className="p-3.5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.10)]">
                                <span className="font-mono text-[8.5px] uppercase tracking-widest text-graphite block mb-1">ISA / IR ARCH</span>
                                <span className="font-mono text-sm font-bold text-[var(--color-ink)] truncate block">{activePillar.telemetry.arch}</span>
                            </div>
                            <div className="p-3.5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.10)]">
                                <span className="font-mono text-[8.5px] uppercase tracking-widest text-graphite block mb-1">LINK STATUS</span>
                                <span className="font-mono text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    {activePillar.telemetry.status}
                                </span>
                            </div>
                        </div>

                        {/* Live Traced Bus Vector Route */}
                        <div className="p-4 rounded-xl bg-[rgba(5,5,8,0.7)] border border-[rgba(0,245,255,0.10)] font-mono text-xs">
                            <div className="flex items-center justify-between text-[9px] uppercase tracking-widest text-graphite mb-2">
                                <span>LIVE IPC BUS FLOW: {activePillar.title.toUpperCase()}</span>
                                <span className="text-[var(--color-accent)] font-bold">{pulsePos.toFixed(1)}% TRANSFERRED</span>
                            </div>

                            {/* SVG Bus Wire */}
                            <svg className="w-full h-8 overflow-visible" viewBox="0 0 500 32">
                                {/* Base track */}
                                <path
                                    d="M 10 16 L 120 16 L 150 26 L 320 26 L 350 16 L 490 16"
                                    fill="none"
                                    stroke="rgba(0,245,255,0.15)"
                                    strokeWidth="2"
                                />
                                {/* Pulsing progress line */}
                                <path
                                    d="M 10 16 L 120 16 L 150 26 L 320 26 L 350 16 L 490 16"
                                    fill="none"
                                    stroke="var(--color-accent)"
                                    strokeWidth="2.5"
                                    strokeDasharray="40 160"
                                    strokeDashoffset={`${-pulsePos * 5}`}
                                    className="drop-shadow-[0_0_8px_var(--color-accent)]"
                                />
                                {/* Endpoint nodes */}
                                <circle cx="10" cy="16" r="3.5" fill="var(--color-accent)" />
                                <circle cx="490" cy="16" r="3.5" fill="var(--color-accent)" />
                            </svg>

                            <p className="text-[11px] text-graphite leading-relaxed mt-2 font-sans">
                                {activePillar.summary} Shipped across multiple production targets under hard realtime and zero-overhead memory constraints.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── BOTTOM: PROFICIENCY METERS + BENCHMARK RATES ── */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* Left (7 cols): Tech proficiency index */}
                <div className="lg:col-span-7 matrix-card p-6 sm:p-7 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md shadow-xl">
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-[rgba(0,245,255,0.10)]">
                        <div>
                            <h3
                                className="text-[var(--color-ink)] text-lg md:text-xl font-bold uppercase tracking-tight"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                Core Competencies &amp; Language Index
                            </h3>
                            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-graphite mt-0.5">
                                PRODUCTION BENCHMARKS · MEASURED BY DEPLOYMENT
                            </p>
                        </div>
                        <span className="font-mono text-[9px] tracking-widest text-[var(--color-accent)] font-bold px-2.5 py-1 rounded bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)]">
                            AUDIT 01
                        </span>
                    </div>

                    <div className="space-y-3.5">
                        {MARKET_ROWS.map((r) => (
                            <div key={r.item} className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-[rgba(0,245,255,0.03)] transition-colors">
                                <div className="flex items-center justify-between text-xs font-mono">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-[var(--color-ink)]">{r.item}</span>
                                        <span className="text-[10px] text-graphite hidden sm:inline">· {r.domain}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[10px] text-[var(--color-accent)] font-semibold">{r.delta}</span>
                                        <span className="font-bold text-[var(--color-accent)] w-8 text-right">{r.index}%</span>
                                    </div>
                                </div>
                                <div className="h-1.5 w-full bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-1000"
                                        style={{
                                            width: `${r.index}%`,
                                            background: 'linear-gradient(90deg, rgba(0,245,255,0.5) 0%, var(--color-accent) 100%)',
                                            boxShadow: '0 0 8px rgba(0,245,255,0.4)',
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right (5 cols): SLAs + Capabilities List */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    {/* SLAs */}
                    <div className="matrix-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md">
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(0,245,255,0.10)]">
                            <h3
                                className="text-[var(--color-ink)] text-base font-bold uppercase tracking-tight"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                Performance SLAs &amp; Benchmarks
                            </h3>
                            <span className="font-mono text-[9px] tracking-widest text-[var(--color-accent)] font-bold px-2 py-0.5 rounded bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)]">
                                SPEC 02
                            </span>
                        </div>
                        <div className="space-y-2.5 font-mono text-xs">
                            {COMMODITY_ROWS.map((r) => (
                                <div key={r.item} className="flex items-center justify-between py-1.5 border-b border-[rgba(0,245,255,0.06)] last:border-b-0">
                                    <span className="text-graphite">{r.item}</span>
                                    <span className="text-[var(--color-accent)] font-bold text-sm">{r.rate}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Specialized capabilities */}
                    <div className="matrix-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md">
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(0,245,255,0.10)]">
                            <h3
                                className="text-[var(--color-ink)] text-base font-bold uppercase tracking-tight"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                Specialized Capabilities
                            </h3>
                            <span className="font-mono text-[9px] tracking-widest text-[var(--color-accent)] font-bold px-2 py-0.5 rounded bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)]">
                                MATRIX 03
                            </span>
                        </div>
                        <ul className="space-y-2 font-mono text-xs p-0 m-0 list-none">
                            {CLASSIFIEDS.map((c, i) => (
                                <li key={i} className="flex gap-2.5 items-center py-1 text-graphite hover:text-[var(--color-ink)] transition-colors">
                                    <span className="text-[var(--color-accent)] font-bold text-[10px]">
                                        // {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="text-[11px] truncate">{c}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}
