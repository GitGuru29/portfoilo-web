import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin, Twitter, FileText, ArrowUpRight, Cpu, Globe, Sparkles, Terminal, ShieldCheck } from 'lucide-react';
import useStore from '../store/useStore';
import { scrollToSection } from '../utils/scrollToSection';

export default function Footer() {
    const location = useLocation();
    const navigate = useNavigate();
    const [timeStr, setTimeStr] = useState('');
    const toggleTerminal = useStore((state) => state.toggleTerminal);

    // Live Sri Lanka Clock (UTC+05:30)
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const options = {
                timeZone: 'Asia/Colombo',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };
            setTimeStr(new Intl.DateTimeFormat('en-US', options).format(now));
        };

        updateClock();
        const timer = setInterval(updateClock, 1000);
        return () => clearInterval(timer);
    }, []);

    // Smooth Scroll Navigation Helper
    const handleNavClick = (e, id) => {
        e.preventDefault();
        const targetId = id === 'home' ? 'hero' : id;
        const jump = () => scrollToSection(targetId);

        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(jump, 150);
        } else {
            jump();
        }
    };

    const marqueeSkills = [
        "SYSTEMS ARCHITECTURE",
        "ANDROID AOSP & NDK",
        "AEROLANG COMPILER",
        "LINUX NATIVE TOOLING",
        "AEGIS LAYER SECURITY",
        "BYBRIDGE PLATFORM",
        "HIGH PERFORMANCE C/C++",
        "LLVM SSA CODEGEN"
    ];

    return (
        <footer className="w-full relative z-20 bg-[var(--color-void)] text-[var(--color-ink)] border-t border-[rgba(0,245,255,0.12)] overflow-hidden font-sans">

            {/* 1. KINETIC MARQUEE TICKER */}
            <div className="w-full bg-[rgba(0,245,255,0.03)] border-b border-[rgba(0,245,255,0.10)] py-3 overflow-hidden relative">
                <div className="flex whitespace-nowrap animate-ticker">
                    {[...marqueeSkills, ...marqueeSkills, ...marqueeSkills].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 mx-4">
                            <span className="text-[10px] md:text-xs tracking-[0.25em] font-mono font-semibold uppercase text-graphite opacity-90">
                                {item}
                            </span>
                            <Sparkles className="w-3 h-3 text-[var(--color-accent)] opacity-60" />
                        </div>
                    ))}
                </div>
            </div>

            {/* MAIN FOOTER */}
            <div className="max-w-[88rem] mx-auto px-6 md:px-10 py-12 relative z-10">

                {/* Brand header & status strip */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(0,245,255,0.10)]">
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(0,245,255,0.25)] bg-[rgba(0,245,255,0.06)] text-[var(--color-accent)] text-[10px] font-mono tracking-widest uppercase font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                            Open for Core Systems &amp; Android Architecture
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-none" style={{ fontFamily: "'Syne', system-ui, sans-serif" }}>
                            SILUNA<span className="text-[var(--color-accent)]">.SYS</span>
                        </h2>
                        <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-graphite">
                            Siluna Nusal Dangalla · Systems Architect &amp; Compiler Engineer · Colombo
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.12)] text-[var(--color-ink)] px-4 py-2.5 rounded-xl">
                        <div className="flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                            <span className="uppercase tracking-widest text-graphite text-[10px]">TIME:</span>
                            <span className="font-bold tabular-nums">{timeStr || '13:00:00 PM'} SLT</span>
                        </div>
                        <div className="w-[1px] h-4 bg-[rgba(0,245,255,0.15)]" />
                        <div className="flex items-center gap-1.5 text-[var(--color-accent)] font-semibold text-[10px]">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                            <span className="uppercase tracking-widest">NOMINAL</span>
                        </div>
                    </div>
                </div>

                {/* 3. FOUR-COLUMN GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-[rgba(0,245,255,0.08)]">

                    {/* Col 1: System Specs */}
                    <div className="space-y-3">
                        <h3 className="text-[11px] font-mono tracking-[0.25em] font-bold text-[var(--color-accent)] uppercase flex items-center gap-1.5">
                            <Cpu className="w-3.5 h-3.5" />
                            Core Disciplines
                        </h3>
                        <p className="text-xs text-graphite leading-relaxed">
                            Low-level C/C++ runtime systems, native Android NDK daemons, Linux kernel hardware emulation (/dev/uinput), and LLVM compiler pipelines.
                        </p>
                    </div>

                    {/* Col 2: Navigation Links */}
                    <div className="space-y-3">
                        <h3 className="text-[11px] font-mono tracking-[0.25em] font-bold text-[var(--color-accent)] uppercase">
                            Navigation
                        </h3>
                        <ul className="space-y-2 font-mono text-xs">
                            {[
                                { label: 'Home / Hero', id: 'home' },
                                { label: 'Selected Work', id: 'projects' },
                                { label: 'Build Chronicle', id: 'timeline' },
                                { label: 'Architecture Stack', id: 'skills' },
                                { label: 'Open Source', id: 'github' },
                                { label: 'Secure Channel', id: 'contact' },
                            ].map(({ label, id }) => (
                                <li key={id}>
                                    <a
                                        href={`#${id}`}
                                        onClick={(e) => handleNavClick(e, id)}
                                        className="text-graphite hover:text-[var(--color-accent)] transition-colors flex items-center gap-2"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-[var(--color-accent)] opacity-50" />
                                        <span>{label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Flagship Builds */}
                    <div className="space-y-3">
                        <h3 className="text-[11px] font-mono tracking-[0.25em] font-bold text-[var(--color-accent)] uppercase">
                            Flagship Builds
                        </h3>
                        <ul className="space-y-2 font-mono text-xs">
                            {[
                                { name: 'ArchTitan OS', href: '#/project/archtitan' },
                                { name: 'AeroLang Compiler', href: 'https://aero-lang-web.vercel.app/' },
                                { name: 'TitanShare & Bybridge', href: '#/project/bybridge' },
                                { name: 'AegisLayer Security', href: '#/project/aegislayer' },
                            ].map((proj) => (
                                <li key={proj.name}>
                                    <a
                                        href={proj.href}
                                        target={proj.href.startsWith('http') ? '_blank' : '_self'}
                                        rel={proj.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="text-graphite hover:text-[var(--color-accent)] transition-colors flex items-center justify-between group"
                                    >
                                        <span>{proj.name}</span>
                                        <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4: Connect & Dispatch */}
                    <div className="space-y-3">
                        <h3 className="text-[11px] font-mono tracking-[0.25em] font-bold text-[var(--color-accent)] uppercase">
                            Direct Channel
                        </h3>
                        <div className="flex flex-col gap-2">
                            {[
                                { label: 'GitHub', href: 'https://github.com/GitGuru29', icon: Github },
                                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siluna-dangalla-0744a02b1/', icon: Linkedin },
                                { label: 'X / Twitter', href: 'https://x.com/siluna36074', icon: Twitter },
                                { label: 'Resume CV ↗', href: '/Siluna_Nusal_CV.pdf', icon: FileText, highlight: true },
                            ].map(({ label, href, icon: Icon, highlight }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center justify-between px-3 py-2 rounded-lg border font-mono text-xs transition-colors ${
                                        highlight
                                            ? 'bg-[rgba(0,245,255,0.08)] border-[rgba(0,245,255,0.30)] text-[var(--color-accent)] hover:bg-[rgba(0,245,255,0.16)] font-bold'
                                            : 'bg-[rgba(0,245,255,0.02)] border-[rgba(0,245,255,0.08)] text-graphite hover:text-[var(--color-ink)] hover:border-[rgba(0,245,255,0.20)]'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Icon className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        <span>{label}</span>
                                    </div>
                                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                                </a>
                            ))}

                            <button
                                onClick={toggleTerminal}
                                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.08)] text-graphite hover:text-[var(--color-ink)] hover:border-[rgba(0,245,255,0.20)] font-mono text-xs transition-colors cursor-pointer"
                            >
                                <div className="flex items-center gap-2">
                                    <Terminal className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                    <span>Interactive Shell</span>
                                </div>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border border-[rgba(0,245,255,0.12)] text-graphite">`</span>
                            </button>

                            <button
                                onClick={() => useStore.getState().setAdminModalOpen(true)}
                                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.08)] text-graphite hover:text-[var(--color-ink)] hover:border-[rgba(0,245,255,0.20)] font-mono text-xs transition-colors cursor-pointer"
                                title="Admin Moderation & Maintenance Control Panel (PIN: 22818)"
                            >
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                    <span>System Control</span>
                                </div>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border border-[rgba(0,245,255,0.12)] text-graphite">PIN</span>
                            </button>
                        </div>
                    </div>

                </div>

                {/* 4. BOTTOM COPYRIGHT */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-graphite">
                    <span>
                        © {new Date().getFullYear()} SILUNA NUSAL DANGALLA · ALL SYSTEMS OPERATIONAL
                    </span>
                    <span className="text-[10px] tracking-wider uppercase text-[var(--color-accent)]">
                        COLOMBO, SRI LANKA · UTC+05:30
                    </span>
                </div>

            </div>
        </footer>
    );
}
