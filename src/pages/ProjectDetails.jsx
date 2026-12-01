import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Layers, Calendar, CheckCircle2, Maximize2, X, Terminal, Shield, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { projectsData } from '../data/projects';
import useStore, { MOODS } from '../store/useStore';
import Footer from '../components/Footer';

export default function ProjectDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const setMood = useStore((state) => state.setMood);
    const [lightboxImg, setLightboxImg] = useState(null);

    const projectIndex = projectsData.findIndex((p) => p.id === id);
    const project = projectIndex !== -1 ? projectsData[projectIndex] : null;
    const prevProject =
        projectIndex !== -1
            ? projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length]
            : null;
    const nextProject =
        projectIndex !== -1
            ? projectsData[(projectIndex + 1) % projectsData.length]
            : null;

    useEffect(() => {
        window.scrollTo(0, 0);
        setLightboxImg(null);

        if (project) {
            setMood(project.mood || MOODS.OWL_MODE);
        } else {
            setMood(MOODS.OWL_MODE);
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (lightboxImg) {
                    setLightboxImg(null);
                } else {
                    navigate('/');
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [project, setMood, navigate, lightboxImg]);

    if (!project) {
        return (
            <div className="relative z-10 w-full min-h-screen flex items-center justify-center flex-col gap-6 bg-[var(--color-void)] p-6 text-center">
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-accent)] font-bold">
                    ERR_404 // ARCHIVE RECORD MISSING
                </span>
                <h1 className="text-4xl md:text-5xl text-[var(--color-ink)] font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>
                    Dossier Not Found
                </h1>
                <p className="text-graphite font-sans text-sm max-w-md">
                    The technical dossier you requested could not be located in the systems repository.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-3 rounded-full bg-[var(--color-accent)] text-black font-mono text-xs tracking-widest uppercase font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_16px_var(--color-accent)]"
                >
                    <ArrowLeft className="w-4 h-4" /> Return to Command Deck [ESC]
                </button>
            </div>
        );
    }

    const allImages = [
        ...(project.images || []),
        ...(project.linuxImages || []),
        ...(project.androidImages || []),
    ];
    const serialNo = String(projectIndex + 1).padStart(2, '0');

    return (
        <div className="relative z-10 w-full min-h-screen pt-24 md:pt-28 bg-[var(--color-void)] text-[var(--color-ink)]">
            <div className="max-w-[1380px] mx-auto px-4 sm:px-8 md:px-12 pb-20">

                {/* Monolithic Dossier Running Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-8 border-b border-[rgba(0,245,255,0.12)]">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-3 text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors group font-mono text-[11px] font-bold tracking-[0.2em] uppercase no-underline"
                    >
                        <span className="p-1.5 rounded-full border border-[rgba(0,245,255,0.2)] group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all">
                            <ArrowLeft className="w-3.5 h-3.5" />
                        </span>
                        <span>
                            Return to Command Deck <span className="text-graphite font-normal">[ESC]</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
                        <span className="hidden md:inline">SILUNA.SYS // CORE ARCHITECTURE DOSSIER</span>
                        <span className="px-3 py-1 rounded-full bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.2)] text-[var(--color-accent)] font-bold">
                            SPEC // {serialNo} OF {String(projectsData.length).padStart(2, '0')}
                        </span>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                        {prevProject && (
                            <Link
                                to={`/project/${prevProject.id}`}
                                className="px-3 py-1 rounded-full border border-[rgba(0,245,255,0.12)] bg-[rgba(10,11,15,0.6)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors no-underline text-graphite"
                                title={`Previous: ${prevProject.title}`}
                            >
                                ← Prev
                            </Link>
                        )}
                        {nextProject && (
                            <Link
                                to={`/project/${nextProject.id}`}
                                className="px-3 py-1 rounded-full border border-[rgba(0,245,255,0.12)] bg-[rgba(10,11,15,0.6)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors no-underline text-graphite"
                                title={`Next: ${nextProject.title}`}
                            >
                                Next →
                            </Link>
                        )}
                    </div>
                </div>

                {/* Monumental Dossier Title Plate */}
                <header className="rounded-2xl border border-[rgba(0,245,255,0.12)] bg-[rgba(10,11,15,0.7)] backdrop-blur-md p-6 md:p-10 lg:p-12 mb-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent" />

                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[rgba(0,245,255,0.08)]">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="px-3 py-1 rounded-full bg-[var(--color-accent)] text-black font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase shadow-[0_0_10px_var(--color-accent)]">
                                SPEC № {serialNo}
                            </span>
                            <span className="text-xs font-mono tracking-[0.22em] text-[var(--color-accent)] uppercase font-bold">
                                {project.role}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                            {project.year && (
                                <span className="px-3 py-0.5 rounded-full border border-[rgba(0,245,255,0.15)] bg-[rgba(0,245,255,0.04)] text-[var(--color-ink)]">
                                    YEAR: {project.year}
                                </span>
                            )}
                            {project.status && (
                                <span className="px-3 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    {project.status}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="max-w-3xl">
                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-ink)] tracking-tight leading-[0.98]" style={{ fontFamily: "'Syne', sans-serif" }}>
                                {project.title}
                            </h1>
                            {project.subtitle && (
                                <p className="mt-3 text-lg md:text-xl font-sans text-graphite leading-relaxed">
                                    {project.subtitle}
                                </p>
                            )}
                        </div>

                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-black transition-all font-mono text-xs font-bold tracking-[0.2em] uppercase flex-shrink-0 shadow-[0_0_18px_var(--color-accent)] no-underline cursor-pointer"
                            >
                                <span>Inspect Live System / Repo</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </a>
                        )}
                    </div>

                    {/* Key Metrics Telemetry Bar */}
                    {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-8 pt-6 border-t border-[rgba(0,245,255,0.10)] grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {project.metrics.map((m, idx) => {
                                const label = typeof m === 'object' && m !== null ? m.label : `SPECIFICATION 0${idx + 1}`;
                                const value = typeof m === 'object' && m !== null ? m.value : m;
                                return (
                                    <div
                                        key={idx}
                                        className="px-4 py-3 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.10)] flex items-center justify-between gap-3"
                                    >
                                        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-graphite truncate">
                                            {label}
                                        </span>
                                        <span className="font-mono text-xs md:text-sm font-bold text-[var(--color-accent)] truncate text-right">
                                            {value}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </header>

                {/* 2-Column Body + Sticky Specification Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left / Main Notes & Visual Plates (8 cols) */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* Technical Notes Sheet */}
                        <div className="rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md p-6 sm:p-8 md:p-10 shadow-xl">
                            <div className="flex items-center justify-between pb-3 mb-6 border-b border-[rgba(0,245,255,0.08)] font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                                <span>ARCHITECTURAL DISPATCH &amp; TECHNICAL SPECIFICATION</span>
                                <span className="text-[var(--color-accent)] font-bold">SILUNA.SYS</span>
                            </div>

                            {project.content ? (
                                <article className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-[var(--color-ink)] prose-p:text-graphite prose-p:font-sans prose-p:leading-relaxed prose-li:text-graphite prose-strong:text-[var(--color-ink)] prose-a:text-[var(--color-accent)] hover:prose-a:underline prose-pre:bg-[rgba(5,5,8,0.9)] prose-pre:border prose-pre:border-[rgba(0,245,255,0.12)] prose-code:text-[var(--color-accent)] prose-code:font-mono">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {project.content}
                                    </ReactMarkdown>
                                </article>
                            ) : (
                                <p className="text-base md:text-lg text-graphite font-sans leading-relaxed whitespace-pre-line">
                                    {project.description}
                                </p>
                            )}
                        </div>

                        {/* System Schematics & Interface Plates Gallery */}
                        {allImages.length > 0 && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-[rgba(0,245,255,0.12)] pb-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                                        <span className="font-mono text-xs tracking-[0.22em] uppercase font-bold text-[var(--color-ink)]">
                                            System Schematics &amp; Visual Plates
                                        </span>
                                    </div>
                                    <span className="text-[var(--color-accent)] font-mono text-xs font-bold">
                                        [{allImages.length} {allImages.length === 1 ? 'PLATE' : 'PLATES'} — CLICK TO ENLARGE]
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {allImages.map((img, i) => (
                                        <div
                                            key={i}
                                            onClick={() => setLightboxImg({ src: img, index: i + 1 })}
                                            className="group rounded-2xl border border-[rgba(0,245,255,0.10)] hover:border-[rgba(0,245,255,0.40)] bg-[rgba(10,11,15,0.7)] backdrop-blur-md overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col"
                                        >
                                            {/* Window Header */}
                                            <div className="px-4 py-2.5 bg-[rgba(5,5,8,0.9)] border-b border-[rgba(0,245,255,0.08)] flex items-center justify-between font-mono text-[9.5px] text-graphite">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2 h-2 rounded-full bg-rose-500/80 inline-block" />
                                                    <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block" />
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
                                                    <span className="ml-1.5 font-bold text-[var(--color-ink)]">
                                                        FIG. {String(i + 1).padStart(2, '0')} // {project.title}
                                                    </span>
                                                </div>
                                                <span className="text-[var(--color-accent)] uppercase font-bold flex items-center gap-1">
                                                    <span>Enlarge</span>
                                                    <Maximize2 className="w-3 h-3" />
                                                </span>
                                            </div>

                                            {/* Preview Image Viewport */}
                                            <div className="relative w-full bg-black/50 flex items-center justify-center p-3 overflow-hidden min-h-[220px]">
                                                <img
                                                    src={img}
                                                    alt={`${project.title} plate ${i + 1}`}
                                                    className="max-w-full max-h-[340px] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                                    loading="lazy"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right / Sticky Specification Sidebar (4 cols) */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                        <div className="rounded-2xl border border-[rgba(0,245,255,0.12)] bg-[rgba(10,11,15,0.75)] backdrop-blur-md p-6 space-y-5 shadow-xl">
                            <div className="pb-3 border-b border-[rgba(0,245,255,0.10)] flex items-center justify-between">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                                    TECHNICAL SPECIFICATION
                                </span>
                                <span className="font-mono text-[10px] text-graphite">
                                    REF #{serialNo}
                                </span>
                            </div>

                            <dl className="space-y-3 font-mono text-xs">
                                <div className="flex items-center justify-between py-1.5 border-b border-[rgba(0,245,255,0.06)]">
                                    <dt className="text-graphite uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                                        <Layers className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        Domain
                                    </dt>
                                    <dd className="font-bold text-[var(--color-ink)] text-right">{project.role}</dd>
                                </div>
                                <div className="flex items-center justify-between py-1.5 border-b border-[rgba(0,245,255,0.06)]">
                                    <dt className="text-graphite uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                                        <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        Chronicle Year
                                    </dt>
                                    <dd className="font-bold text-[var(--color-ink)]">{project.year || '2025'}</dd>
                                </div>
                                <div className="flex items-center justify-between py-1.5 border-b border-[rgba(0,245,255,0.06)]">
                                    <dt className="text-graphite uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        State
                                    </dt>
                                    <dd className="font-bold text-[var(--color-accent)]">{project.status || 'PRODUCTION'}</dd>
                                </div>
                                <div className="flex items-center justify-between py-1.5 border-b border-[rgba(0,245,255,0.06)]">
                                    <dt className="text-graphite uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                                        <Cpu className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        Visual Plates
                                    </dt>
                                    <dd className="font-bold text-[var(--color-ink)]">{allImages.length} Figures</dd>
                                </div>
                            </dl>

                            {/* Stack Tags */}
                            {project.stack && project.stack.length > 0 && (
                                <div className="pt-2">
                                    <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-graphite mb-2.5">
                                        Architecture &amp; Toolchain
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.10)] font-mono text-[9px] font-semibold text-[var(--color-ink)] uppercase tracking-wider"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="pt-4 border-t border-[rgba(0,245,255,0.10)] flex flex-col gap-2.5">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full py-3 px-4 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-black font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all no-underline shadow-[0_0_12px_var(--color-accent)]"
                                    >
                                        <span>Open Repository / Live Build</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                )}
                                <Link
                                    to="/"
                                    className="w-full py-2.5 px-4 rounded-xl bg-[rgba(0,245,255,0.04)] hover:bg-[rgba(0,245,255,0.10)] border border-[rgba(0,245,255,0.15)] text-[var(--color-ink)] font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all no-underline"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    <span>Back to Command Deck</span>
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Sequential Monograph Navigation (Prev / Next Dossier) */}
                <div className="mt-16 pt-10 border-t border-[rgba(0,245,255,0.12)] grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prevProject && (
                        <Link
                            to={`/project/${prevProject.id}`}
                            className="group p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] hover:border-[var(--color-accent)] transition-all flex flex-col justify-between no-underline"
                        >
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite group-hover:text-[var(--color-accent)]">
                                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                                <span>Previous Dossier</span>
                            </div>
                            <div className="mt-3">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)] font-bold block">
                                    {prevProject.role}
                                </span>
                                <h4 className="text-xl md:text-2xl font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors mt-0.5" style={{ fontFamily: "'Syne', sans-serif" }}>
                                    {prevProject.title}
                                </h4>
                            </div>
                        </Link>
                    )}

                    {nextProject && (
                        <Link
                            to={`/project/${nextProject.id}`}
                            className="group p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] hover:border-[var(--color-accent)] transition-all flex flex-col justify-between text-right items-end no-underline"
                        >
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite group-hover:text-[var(--color-accent)]">
                                <span>Next Dossier</span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                            <div className="mt-3">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)] font-bold block">
                                    {nextProject.role}
                                </span>
                                <h4 className="text-xl md:text-2xl font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors mt-0.5" style={{ fontFamily: "'Syne', sans-serif" }}>
                                    {nextProject.title}
                                </h4>
                            </div>
                        </Link>
                    )}
                </div>
            </div>

            {/* Lightbox Modal for Inspecting Schematics */}
            {lightboxImg && (
                <div
                    onClick={() => setLightboxImg(null)}
                    className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-6xl w-full rounded-2xl border border-[rgba(0,245,255,0.25)] bg-[rgba(10,11,15,0.95)] p-4 md:p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[rgba(0,245,255,0.12)] font-mono text-xs">
                            <span className="font-bold text-[var(--color-ink)] uppercase tracking-widest">
                                PLATE 0{lightboxImg.index} // {project.title}
                            </span>
                            <button
                                onClick={() => setLightboxImg(null)}
                                className="px-3 py-1 rounded-full bg-[var(--color-accent)] text-black font-bold flex items-center gap-1 text-[10px] uppercase tracking-widest cursor-pointer shadow-[0_0_10px_var(--color-accent)]"
                            >
                                <X className="w-3.5 h-3.5" /> Close [ESC]
                            </button>
                        </div>
                        <div className="p-2 flex items-center justify-center max-h-[78vh] overflow-auto">
                            <img
                                src={lightboxImg.src}
                                alt={`${project.title} enlarged plate`}
                                className="max-w-full max-h-[74vh] object-contain rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Global Footer */}
            <Footer />
        </div>
    );
}
