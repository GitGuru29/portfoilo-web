import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Calendar, Palette, Volume2, VolumeX, Eye, Compass, Camera } from 'lucide-react';
import useStore from '../store/useStore';
import { playClickSound } from '../utils/soundFX';
import { fetchGitHubProfile } from '../services/githubDataService';

const EDITION_CYCLE = ['monolith', 'plasma', 'aurora', 'magma', 'chrome', 'phosphor', 'studio', 'cyber', 'cobalt', 'violet'];

const EDITION_NAMES = {
    monolith: 'MONOLITH 2001',
    plasma: 'CYBER PLASMA',
    aurora: 'AURORA VIOLET',
    magma: 'CRIMSON MAGMA',
    chrome: 'TITANIUM CHROME',
    phosphor: 'MATRIX PHOSPHOR',
    studio: 'STUDIO WHITE',
    cyber: 'OBSIDIAN VOID',
    cobalt: 'MIDNIGHT COBALT',
    violet: 'NEON TOKYO',
};

export default function SystemMetricsWidget() {
    const [githubData, setGithubData] = useState({ repos: 41, followers: 69 });
    const [cpuLoad, setCpuLoad] = useState(18);
    const [time, setTime] = useState('');
    const [scrollDepth, setScrollDepth] = useState(0);
    const [scrollPercent, setScrollPercent] = useState(0);

    const soundEnabled = useStore((s) => s.soundEnabled);
    const setSoundEnabled = useStore((s) => s.setSoundEnabled);
    const setMeetingModalOpen = useStore((s) => s.setMeetingModalOpen);
    const accentTheme = useStore((s) => s.accentTheme);
    const setAccentTheme = useStore((s) => s.setAccentTheme);

    const cycleEdition = () => {
        const idx = EDITION_CYCLE.indexOf(accentTheme);
        const next = EDITION_CYCLE[(idx + 1) % EDITION_CYCLE.length];
        setAccentTheme(next);
        playClickSound(soundEnabled);
    };

    const toggleAudio = () => {
        setSoundEnabled(!soundEnabled);
        playClickSound(!soundEnabled);
    };

    // Live clock & scroll telemetry
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-US', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                })
            );
        };
        updateTime();
        const clockInterval = setInterval(updateTime, 1000);

        const handleScroll = () => {
            const y = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
            setScrollDepth(Math.round(y));
            setScrollPercent(Math.min(100, Math.max(0, Math.round(pct))));
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        fetchGitHubProfile('GitGuru29').then((p) => {
            if (p && p.publicRepos !== undefined) {
                setGithubData({ repos: p.publicRepos, followers: p.followers });
            }
        });

        const cpuInterval = setInterval(() => {
            setCpuLoad((prev) => Math.max(8, Math.min(68, prev + (Math.random() * 10 - 5))));
        }, 2400);

        return () => {
            clearInterval(clockInterval);
            clearInterval(cpuInterval);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const activeThemeLabel = EDITION_NAMES[accentTheme] || accentTheme.toUpperCase();

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 left-0 right-0 z-[90] flex items-center justify-between px-3 md:px-6 py-1.5 select-none transition-all duration-300"
            style={{
                background: 'rgba(5, 5, 8, 0.88)',
                backdropFilter: 'blur(16px) saturate(180%)',
                WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                borderTop: '1px solid rgba(0, 245, 255, 0.12)',
                boxShadow: '0 -4px 24px rgba(0,0,0,0.6)',
            }}
        >
            {/* Left: CPU + Camera Viewfinder Telemetry */}
            <div className="flex items-center gap-3 sm:gap-5">
                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse shadow-[0_0_8px_var(--color-accent)]" />
                    <span className="text-[9px] font-mono tracking-[0.2em] text-[var(--color-ink)] font-bold uppercase hidden xs:inline">
                        REC [●]
                    </span>
                </div>

                <div className="flex items-center gap-1.5">
                    <Cpu className="w-3 h-3 text-[var(--color-accent)]" />
                    <span className="text-[9px] font-mono tracking-[0.18em] text-[var(--color-ink)] font-semibold tabular-nums">
                        CPU {cpuLoad.toFixed(0)}%
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-1.5 text-[9px] font-mono tracking-[0.2em] text-graphite uppercase">
                    <Camera className="w-3 h-3 text-[var(--color-accent)]" />
                    <span>35MM · ƒ/1.4 · 60FPS</span>
                </div>
            </div>

            {/* Center: Scroll Depth & Signature */}
            <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.24em] text-graphite uppercase">
                <div className="hidden lg:flex items-center gap-2">
                    <span>SILUNA.SYS PROTOCOL</span>
                    <span className="text-[rgba(0,245,255,0.25)]">·</span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--color-ink)] font-bold">
                    <span className="text-graphite font-normal">DEPTH:</span>
                    <span className="text-[var(--color-accent)] tabular-nums">{scrollDepth}PX</span>
                    <span className="text-graphite font-normal">({scrollPercent}%)</span>
                </div>
            </div>

            {/* Right: Sound FX + Edition Cycler + Briefing Button */}
            <div className="flex items-center gap-2 sm:gap-3">
                {/* Audio Toggle */}
                <button
                    onClick={toggleAudio}
                    title={soundEnabled ? 'Disable Audio FX' : 'Enable Audio FX'}
                    className="p-1 rounded text-graphite hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                >
                    {soundEnabled ? <Volume2 size={13} className="text-[var(--color-accent)]" /> : <VolumeX size={13} />}
                </button>

                {/* Edition Pill */}
                <button
                    onClick={cycleEdition}
                    title="Cycle Visual Profile"
                    className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[rgba(0,245,255,0.18)] bg-[rgba(0,245,255,0.05)] hover:border-[var(--color-accent)] transition-all cursor-pointer font-mono text-[8.5px] uppercase tracking-wider text-[var(--color-ink)] font-semibold"
                >
                    <Palette size={10} className="text-[var(--color-accent)]" />
                    <span className="hidden sm:inline">{activeThemeLabel}</span>
                    <span className="sm:hidden">{accentTheme.toUpperCase()}</span>
                </button>

                {/* Direct Briefing Button */}
                <button
                    onClick={() => {
                        setMeetingModalOpen(true);
                        playClickSound(soundEnabled);
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-[var(--color-accent)] hover:opacity-90 text-black font-mono text-[8.5px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_10px_var(--color-accent)]"
                >
                    DISPATCH
                </button>
            </div>
        </motion.div>
    );
}
