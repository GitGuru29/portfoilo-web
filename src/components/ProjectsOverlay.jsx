import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Cpu, Terminal, Shield, Smartphone, Activity, Sparkles, ChevronRight } from 'lucide-react';
import usePageReveal from '../utils/usePageReveal';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_LABELS = {
    'android-sys': 'Android Internals',
    'linux-sys':   'Linux Systems',
    'os-dev':      'OS & Compilers',
    'ai':          'AI & Quantitative',
    'cyber-sec':   'Cyber Security',
    'web':         'Web Architecture',
};

const CATEGORY_DOTS = {
    'android-sys': '#10b981',
    'linux-sys':   '#38bdf8',
    'os-dev':      '#dfb15b',
    'ai':          '#f59e0b',
    'cyber-sec':   '#ef4444',
    'web':         '#06b6d4',
};

const pad        = (n) => String(n).padStart(2, '0');
const categoryOf = (p) => CATEGORY_LABELS[p.categoryId] || p.role;
const dotColor   = (p) => CATEGORY_DOTS[p.categoryId] || 'var(--color-accent)';
const tagsOf     = (p) => p.stack && p.stack.length ? p.stack : p.role.split(' / ').slice(0, 4).map((t) => t.trim());
const coverImage = (p) => (p.images && p.images[0]) || (p.androidImages && p.androidImages[0]) || (p.linuxImages && p.linuxImages[0]) || null;

/** 3D Perspective Tilt Card */
function CinemaTiltCard({ children, className = '' }) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale3d(1.01, 1.01, 1.01)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
        >
            {children}
        </div>
    );
}

/** Flagship Cinema Monolith Card */
function FlagshipCinemaCard({ project, num }) {
    const isArchTitan = project.id === 'archtitan';
    const isBybridge = project.id === 'bybridge';
    const isAegisLayer = project.id === 'aegislayer';
    const isAeroLang = project.id === 'aerolang';
    const img = coverImage(project);
    const tags = tagsOf(project);
    const metrics = project.metrics || [];
    const [viewMode, setViewMode] = useState(isArchTitan ? 'gallery' : 'specimen');

    return (
        <CinemaTiltCard className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-10 rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(10,11,15,0.85)] shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                {/* Top ambient glow */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-80" />

                {/* Left Column: Dossier Information */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(255,255,255,0.08)]">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-bold text-[var(--color-accent)] bg-[rgba(223,177,91,0.1)] border border-[rgba(223,177,91,0.25)] px-3 py-1 rounded-full">
                                    ACT I // SPECIMEN #{num}
                                </span>
                                <span
                                    className="w-2 h-2 rounded-full animate-pulse"
                                    style={{ background: dotColor(project) }}
                                />
                                <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-semibold text-graphite">
                                    {categoryOf(project)}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase">
                                <span className="text-graphite">{project.year}</span>
                                {project.status && (
                                    <span className="px-2.5 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 rounded-full font-bold text-[9px]">
                                        ● {project.status}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div>
                            <Link
                                to={`/project/${project.id}`}
                                className="group/t inline-block no-underline"
                            >
                                <h3
                                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-ink)] group-hover/t:text-[var(--color-accent)] transition-colors leading-[1.05] tracking-tight"
                                    style={{ fontFamily: "'Syne', sans-serif" }}
                                >
                                    {project.title}
                                </h3>
                            </Link>
                            {project.subtitle && (
                                <p className="mt-2 font-mono text-xs sm:text-sm tracking-wider text-[var(--color-accent)] font-semibold">
                                    {project.subtitle}
                                </p>
                            )}
                        </div>

                        <p className="text-sm sm:text-base leading-relaxed text-graphite m-0 font-sans">
                            {project.description}
                        </p>

                        {/* Real Metrics Grid */}
                        {metrics.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[rgba(255,255,255,0.02)] rounded-xl border border-[rgba(255,255,255,0.08)] mt-2">
                                {metrics.map((m, idx) => (
                                    <div key={idx} className="flex flex-col gap-1 border-r last:border-r-0 border-[rgba(255,255,255,0.08)] pr-2">
                                        <span className="font-mono text-[8.5px] tracking-wider uppercase text-graphite truncate">
                                            {m.label}
                                        </span>
                                        <span className="font-mono text-xs sm:text-sm font-bold text-[var(--color-ink)] truncate">
                                            {m.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Bottom Tags + CTAs */}
                    <div className="pt-4 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                            {tags.map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-2.5 py-1 rounded-md bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] font-mono text-[10px] text-graphite"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.04)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] font-mono text-[10px] tracking-wider uppercase font-semibold inline-flex items-center gap-1.5 rounded-full transition-all text-[var(--color-ink)] no-underline"
                                >
                                    <span>Source Git</span>
                                    <ExternalLink size={12} />
                                </a>
                            )}
                            <Link
                                to={`/project/${project.id}`}
                                className="px-5 py-2.5 bg-[var(--color-accent)] hover:opacity-90 text-[#050508] font-mono text-[11px] tracking-wider uppercase font-bold inline-flex items-center gap-2 rounded-full transition-all shadow-[0_0_24px_rgba(223,177,91,0.3)] no-underline"
                            >
                                <span>Inspect Monograph</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Column: Interactive Window Showcase */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                    <div className="relative rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#050608] overflow-hidden shadow-2xl flex flex-col">
                        {/* Window Header */}
                        <div className="px-4 py-3 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                                <span className="ml-2 font-mono text-[10px] text-slate-300 font-semibold truncate">
                                    {isArchTitan ? 'archtitan // hyprland.wayland' : `${project.id} // telemetry`}
                                </span>
                            </div>

                            {/* View Switcher Tabs */}
                            <div className="flex items-center gap-1 bg-black/50 p-0.5 rounded-lg border border-white/10 shrink-0">
                                {isArchTitan ? (
                                    <>
                                        <button
                                            onClick={() => setViewMode('gallery')}
                                            className={`px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                                                viewMode === 'gallery'
                                                    ? 'bg-[var(--color-accent)] text-[#050508] font-bold'
                                                    : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            UI
                                        </button>
                                        <button
                                            onClick={() => setViewMode('telemetry')}
                                            className={`px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                                                viewMode === 'telemetry'
                                                    ? 'bg-[var(--color-accent)] text-[#050508] font-bold'
                                                    : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            Fetch
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => setViewMode('specimen')}
                                            className={`px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                                                viewMode === 'specimen'
                                                    ? 'bg-[var(--color-accent)] text-[#050508] font-bold'
                                                    : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            Plate
                                        </button>
                                        <button
                                            onClick={() => setViewMode('ir')}
                                            className={`px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                                                viewMode === 'ir'
                                                    ? 'bg-[var(--color-accent)] text-[#050508] font-bold'
                                                    : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            Code
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Viewport content */}
                        <div className="relative min-h-[280px] sm:min-h-[320px] flex items-center justify-center p-6 bg-gradient-to-b from-[#08090d] via-[#050608] to-[#020204]">
                            {isArchTitan ? (
                                viewMode === 'gallery' ? (
                                    <div className="flex flex-col items-center justify-center gap-3">
                                        <img
                                            src="/archtitan/gallery.png"
                                            alt="ArchTitan OS Hyprland UI"
                                            loading="lazy"
                                            decoding="async"
                                            className="max-h-[180px] w-auto object-contain rounded-xl drop-shadow-[0_0_40px_rgba(223,177,91,0.25)] transition-transform duration-500 hover:scale-105"
                                        />
                                        <span className="font-mono text-[9px] text-graphite tracking-widest uppercase">
                                            Titan Design Language (Qt6) on Hyprland Wayland
                                        </span>
                                    </div>
                                ) : (
                                    <div className="w-full font-mono text-[10px] text-slate-300 space-y-1 select-text">
                                        <div className="text-emerald-400 font-bold">siluna@archtitan-os</div>
                                        <div className="text-slate-600">─────────────────────────</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">OS:</span> ArchTitan OS v3.1 x86_64</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">Kernel:</span> 6.12.1-arch-zen (cgroups v2)</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">Uptime:</span> 23d 04h 12m</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">WM:</span> Hyprland (Wayland Native)</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">Theme:</span> Catppuccin Mocha (TDL Qt6)</div>
                                        <div><span className="text-[var(--color-accent)] font-semibold">Memory:</span> 178 MiB / 32140 MiB (Idle)</div>
                                    </div>
                                )
                            ) : isBybridge ? (
                                <div className="flex items-center justify-between gap-5 w-full">
                                    <div className="w-28 h-44 rounded-2xl border-2 border-slate-700 bg-black p-1 shrink-0 overflow-hidden shadow-2xl">
                                        <img
                                            src="/bybridge/android-1.png"
                                            alt="Bybridge Android UI"
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover rounded-xl"
                                        />
                                    </div>
                                    <div className="flex-1 font-mono text-[10px] text-slate-300 space-y-2">
                                        <div className="text-[var(--color-accent)] font-bold flex items-center gap-1.5">
                                            <Activity size={12} />
                                            <span>BRIDGE NOMINAL</span>
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-[9px] text-slate-400 space-y-1">
                                            <div className="text-emerald-400">$ bybridge --stream</div>
                                            <div>Linux &lt;=&gt; Android</div>
                                            <div className="text-cyan-300">H.264 RTP 120 FPS</div>
                                            <div className="text-amber-400">Latency: &lt; 8ms LAN</div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full font-mono text-[11px] text-slate-300 space-y-1.5 select-text p-2">
                                    <div className="text-[var(--color-accent)] font-semibold">// Lowering Aero AST into LLVM SSA Form</div>
                                    <div className="text-emerald-400">define i32 @aero_runtime_entry() #0 &#123;</div>
                                    <div className="pl-4 text-slate-400">%1 = alloca i32, align 4</div>
                                    <div className="pl-4 text-cyan-300">%res = call fastcc i32 @evaluate_ast(%AST* %root)</div>
                                    <div className="pl-4 text-purple-300">ret i32 %res</div>
                                    <div className="text-emerald-400">&#125;</div>
                                </div>
                            )}
                        </div>

                        {/* Bottom Status Ribbon */}
                        <div className="px-4 py-2 bg-[rgba(255,255,255,0.02)] border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono text-[9px] text-slate-400">
                            <span className="flex items-center gap-1.5 text-[var(--color-accent)] font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-ping" />
                                {isArchTitan ? 'CGROUPS V2 / THM v3.1 ACTIVE' : 'SYSTEM NOMINAL'}
                            </span>
                            <span className="uppercase text-slate-500">
                                {isArchTitan ? 'Linux 6.12-zen · Hyprland' : 'AArch64 / x86_64 Native'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </CinemaTiltCard>
    );
}

/** Regular Project Row (#04+) */
function ProjectRow({ project, num }) {
    const tags = tagsOf(project);
    const primaryMetric = project.metrics && project.metrics[0];

    return (
        <Link
            to={`/project/${project.id}`}
            data-cursor="Open Dossier"
            className="block group no-underline"
        >
            <article className="p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(10,11,15,0.60)] hover:bg-[rgba(10,11,15,0.90)] hover:border-[rgba(223,177,91,0.35)] transition-all duration-300 flex items-center justify-between gap-4 backdrop-blur-md">
                <span className="font-mono text-sm font-bold text-[var(--color-accent)] w-6 shrink-0">{num}</span>

                <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: dotColor(project) }}
                    title={categoryOf(project)}
                />

                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span
                            className="font-bold text-base text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                            {project.title}
                        </span>
                        {project.subtitle && (
                            <span className="hidden md:inline font-mono text-[10px] text-graphite truncate">
                                — {project.subtitle}
                            </span>
                        )}
                        {project.year && (
                            <span className="font-mono text-[9px] text-graphite/80 ml-auto sm:ml-0">
                                [{project.year}]
                            </span>
                        )}
                    </div>
                    <p className="font-sans text-xs text-graphite truncate mt-0.5 m-0">
                        {project.description}
                    </p>
                </div>

                <div className="hidden lg:flex items-center gap-1.5 shrink-0">
                    {primaryMetric && (
                        <span className="px-2.5 py-0.5 rounded-full font-mono text-[9px] bg-[rgba(223,177,91,0.1)] border border-[rgba(223,177,91,0.25)] text-[var(--color-accent)] font-semibold mr-1">
                            {primaryMetric.value}
                        </span>
                    )}
                    {tags.slice(0, 3).map((tag, i) => (
                        <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] font-mono text-[9px] text-graphite"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <ArrowUpRight
                    size={16}
                    className="text-graphite group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                />
            </article>
        </Link>
    );
}

export default function ProjectsOverlay({ projects = [], isFiltered = false, children }) {
    const pinTrackRef = useRef(null);
    const horizontalRowRef = useRef(null);
    const progressBarRef = useRef(null);
    const [showAll, setShowAll] = useState(false);

    // Flagship systems for the Kubrick horizontal pinned filmography track
    const flagships = !isFiltered && projects.length >= 3 ? projects.slice(0, 4) : [];
    const restProjects = !isFiltered && projects.length >= 3 ? projects.slice(4) : projects;

    // ── KUBRICK PINNED HORIZONTAL FILMOGRAPHY TRACK ──
    useEffect(() => {
        if (isFiltered || !pinTrackRef.current || !horizontalRowRef.current || flagships.length === 0) return;

        const ctx = gsap.context(() => {
            const track = horizontalRowRef.current;
            const scrollDistance = () => track.scrollWidth - window.innerWidth + 120;

            const tween = gsap.to(track, {
                x: () => -scrollDistance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: pinTrackRef.current,
                    start: 'top top',
                    end: () => `+=${scrollDistance() + 800}`,
                    pin: true,
                    scrub: 1.1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        if (progressBarRef.current) {
                            progressBarRef.current.style.width = `${Math.round(self.progress * 100)}%`;
                        }
                    },
                },
            });

            return () => tween.kill();
        }, pinTrackRef);

        return () => ctx.revert();
    }, [isFiltered, flagships.length]);

    if (!projects.length) {
        return (
            <section className="py-12">
                {children}
                <div className="text-center py-16 p-6 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md">
                    <span className="font-mono text-xs uppercase tracking-widest text-graphite">
                        — No projects match your selected filter —
                    </span>
                </div>
            </section>
        );
    }

    return (
        <div className="w-full flex flex-col gap-10">

            {/* ── KUBRICK PINNED HORIZONTAL TRACK (When un-filtered) ── */}
            {!isFiltered && flagships.length > 0 && (
                <div
                    ref={pinTrackRef}
                    className="w-full h-screen relative flex flex-col justify-between py-6 overflow-hidden bg-[var(--color-void)]"
                >
                    {/* Header bar on top of the pinned track */}
                    <div className="max-w-[88rem] w-full mx-auto px-6 flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-3 font-mono text-[10px] tracking-[0.25em] uppercase text-graphite">
                        <div className="flex items-center gap-3">
                            <span className="text-[var(--color-accent)] font-bold">FILMOGRAPHY TRACK</span>
                            <span>·</span>
                            <span>{flagships.length} FLAGSHIP RELEASES</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2">
                            <span>HORIZONTAL TRAVERSE</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                        </div>
                    </div>

                    {/* Progress Bar scrubbing across the screen */}
                    <div className="w-full h-[2px] bg-[rgba(255,255,255,0.06)] relative overflow-hidden">
                        <div
                            ref={progressBarRef}
                            className="h-full bg-[var(--color-accent)] transition-none"
                            style={{ width: '0%', boxShadow: '0 0 10px var(--color-accent)' }}
                        />
                    </div>

                    {/* The Horizontal Sliding Container */}
                    <div className="flex-1 flex items-center overflow-visible">
                        <div
                            ref={horizontalRowRef}
                            className="flex items-center gap-8 pl-6 pr-20 will-change-transform"
                        >
                            {flagships.map((proj, i) => (
                                <div
                                    key={proj.id}
                                    className="w-[88vw] max-w-[1080px] shrink-0"
                                >
                                    <FlagshipCinemaCard project={proj} num={pad(i + 1)} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom cue */}
                    <div className="max-w-[88rem] w-full mx-auto px-6 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] text-graphite uppercase">
                        <span>Scroll Down to Slide Across Track →</span>
                        <span>01 / 0{flagships.length}</span>
                    </div>
                </div>
            )}

            {/* ── TOOLBAR: Category filter + Search ── */}
            <div className="w-full pt-8">
                {children}
            </div>

            {/* ── CATALOG LEDGER: Full project list ── */}
            <div className="w-full flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)] font-mono text-[10px] uppercase tracking-wider text-graphite">
                    <span>Systems &amp; Daemons Catalog</span>
                    <span>{restProjects.length} Repositories</span>
                </div>

                {restProjects.map((proj, i) => (
                    <ProjectRow
                        key={proj.id}
                        project={proj}
                        num={pad((isFiltered ? 0 : flagships.length) + i + 1)}
                    />
                ))}
            </div>

        </div>
    );
}
